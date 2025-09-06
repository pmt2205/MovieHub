// controllers/paymentController.js
import axios from "axios";
import crypto from "crypto";
import bookingModel from "../models/bookingModel.js";
import paymentModel from "../models/paymentModel.js";

const momoEndpoint = "https://test-payment.momo.vn/v2/gateway/api/create";
const partnerCode = "MOMO";
const accessKey = "F8BBA842ECF85";
const secretKey = "K951B6PE1waDMi640xX08PD3vg6EkVlz";


// API: Tạo thanh toán MoMo
export const getPaymentById = async (req, res) => {
  try {
    const { id } = req.params;
    const payment = await paymentModel.findOne({ orderId: id }).populate("booking");

    if (!payment) return res.status(404).json({ message: "Payment not found" });

    res.json(payment);
  } catch (err) {
    console.error("Lỗi lấy payment:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// API: Tạo thanh toán MoMo
export const createMomoPayment = async (req, res) => {
  try {
    const { bookingId, amount } = req.body;

    const requestId = partnerCode + new Date().getTime();
    const orderId = bookingId + "_" + new Date().getTime();

    const orderInfo = "Thanh toán đặt vé phim qua MoMo";
    const redirectUrl = "http://localhost:5173/PaymentResult";
    const ipnUrl = "https://b208f2b0ef4a.ngrok-free.app/momo-ipn";

    const rawSignature =
      "accessKey=" + accessKey +
      "&amount=" + amount +
      "&extraData=" +
      "&ipnUrl=" + ipnUrl +
      "&orderId=" + orderId +
      "&orderInfo=" + orderInfo +
      "&partnerCode=" + partnerCode +
      "&redirectUrl=" + redirectUrl +
      "&requestId=" + requestId +
      "&requestType=captureWallet";

    // tạo chữ ký
    const signature = crypto
      .createHmac("sha256", secretKey)
      .update(rawSignature)
      .digest("hex");

    const requestBody = {
      partnerCode,
      accessKey,
      requestId,
      amount,
      orderId,
      orderInfo,
      redirectUrl,
      ipnUrl,
      requestType: "captureWallet",
      extraData: "",
      signature,
      lang: "vi"
    };

    const response = await axios.post(momoEndpoint, requestBody, {
      headers: { "Content-Type": "application/json" }
    });

    // Lưu Payment pending
    const payment = new paymentModel({
      booking: bookingId,
      orderId,
      amount,
      method: "momo",
      status: "pending"
    });
    await payment.save();

    return res.json(response.data); // trong đó có payUrl để frontend redirect
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi tạo thanh toán MoMo" });
  }
};

// /api/payments/momo-ipn
export const momoIpn = async (req, res) => {
  try {
    const { orderId, resultCode } = req.body;

    // Tìm payment theo orderId (nếu bạn lưu orderId trong db)
    let payment = await paymentModel.findOne({ orderId });

    if (resultCode === 0) {
      payment.status = "success";
      await payment.save();

      // update booking
      const bookingId = orderId.split("_")[0];
      await bookingModel.findByIdAndUpdate(bookingId, { status: "paid" });
    } else {
      payment.status = "failed";
      await payment.save();
    }

    res.json({ message: "IPN received" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "IPN error" });
  }
};


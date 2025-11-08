export function getStaticQrUrl(receiverId) {
  // For a static-QR setup: the admin should place images under public/vnpay/qr_<id>.png
  // Example: /public/vnpay/qr_helper1.png -> served at /vnpay/qr_helper1.png
  if (!receiverId) receiverId = "default";
  return `/vnpay/qr_${receiverId}.png`;
}

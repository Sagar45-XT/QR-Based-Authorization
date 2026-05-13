const QRCode = require("qrcode");

const generateRoomQR = async (roomId) => {
  try {
    const qrData = JSON.stringify({
      roomId,
    });

    const qrImage = await QRCode.toDataURL(qrData);
    return qrImage;

  } catch (error) {
        throw new Error(
        "QR generation failed"
        );
    }
};

module.exports = generateRoomQR;
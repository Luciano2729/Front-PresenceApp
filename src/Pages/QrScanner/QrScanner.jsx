import { useState } from "react";
// import { QrReader } from "react-qr-reader";

function QrScanner() {
  const [data, setData] = useState("Aucun QR Code scanné");

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-4">Scanner QR Code</h2>
      
      <div className="mx-auto w-80">
        <QrReader
          onResult={(result, error) => {
            if (!!result) {
              setData(result?.text);
            }
            if (!!error) {
              // console.log(error);
            }
          }}
          constraints={{ facingMode: "environment" }} // Utilise la caméra arrière
          className="w-full rounded-lg"
        />
      </div>

      <p className="mt-4 text-gray-700">
        Résultat: <span className="font-mono">{data}</span>
      </p>
    </div>
  );
}

export default QrScanner;

// packages/nextjs/components/PayButton.tsx
"use client";

import { parseEther } from "viem";
// Para birimini (MON) matematiğe çevirir
import { useCart } from "~~/context/CartContext";
import { useScaffoldWriteContract } from "~~/hooks/scaffold-eth";

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// packages/nextjs/components/PayButton.tsx

// Senin yazdığın sepet beyni

export const PayButton = () => {
  const { totalPrice, clearCart } = useCart();

  // 1. Kanca Hazırlığı: Kontrata yazma yeteneğini çağırıyoruz
  const { writeContractAsync, isMining } = useScaffoldWriteContract("YourContract");

  const handlePayment = async () => {
    try {
      // 2. İşlem Başlıyor
      await writeContractAsync({
        functionName: "premium", // 👈 DİKKAT: Arkadaşın fonksiyon adını buraya yazacağız (örn: buyProduct)
        value: parseEther(totalPrice.toString()), // Gönderilecek MON miktarı
        // args: [1, 2], // Eğer ürün ID'lerini de yollamak gerekirse burayı açacağız
      });

      // 3. Başarılı Olursa
      console.log("Ödeme blokzincire işlendi!");
      clearCart(); // Sepeti boşalt
      alert("🎉 Siparişiniz başarıyla alındı!");
    } catch (e) {
      console.error("Ödeme sırasında hata oluştu:", e);
    }
  };

  return (
    <button
      onClick={handlePayment}
      disabled={isMining || totalPrice === 0} // İşlem sürüyorsa veya sepet boşsa tıklanmaz
      className={`w-full font-bold py-3 rounded-xl shadow-lg transition-all transform hover:scale-105 ${
        isMining ? "bg-gray-400 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700 text-white"
      }`}
    >
      {isMining ? "İşlem Onaylanıyor..." : `${totalPrice} MON ÖDE`}
    </button>
  );
};

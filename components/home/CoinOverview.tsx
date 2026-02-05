import { fetcher } from "@/lib/coingecko.actions";
import Image from "next/image";

const CoinOverview = async () => {
  let coin: CoinDetailsData | null = null;

  try {
    coin = await fetcher<CoinDetailsData>("/coins/bitcoin", {
      dex_pair_format: "symbol",
    });
  } catch (error) {
    console.error(error);
  }

  if (!coin) {
    return <div>Failed to load coin data</div>;
  }

  return (
    <div id="coin-overview">
      <div className="header pt-2">
        <Image src={coin.image.large} alt={coin.name} width={56} height={56} />

        <div className="info">
          <p>
            {coin.name} / {coin.symbol.toUpperCase()}
          </p>

          <h1>
            ₹
            {coin.market_data.current_price.inr.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h1>
        </div>
      </div>
    </div>
  );
};

export default CoinOverview;

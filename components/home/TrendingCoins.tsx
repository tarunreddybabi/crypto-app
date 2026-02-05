import { fetcher } from "@/lib/coingecko.actions";
import DataTable from "../DataTable";
import Link from "next/link";
import Image from "next/image";
import { TrendingDown, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

type TrendingResponse = {
  coins: TrendingCoin[];
};

const TrendingCoins = async () => {
  let trendingData: TrendingResponse | null = null;

  const columns: DataTableColumn<TrendingCoin>[] = [
    {
      header: "Name",
      cellClassName: "name-cell",
      cell: (coin) => {
        const item = coin.item;

        return (
          <Link href={`/coins/${item.id}`}>
            <Image src={item.large} alt={item.name} width={36} height={36} />
          </Link>
        );
      },
    },

    {
      header: "24h Change",
      cellClassName: "name-cell",
      cell: (coin) => {
        const item = coin.item;

        const change = item.data.price_change_percentage_24h.inr;

        const isTrendingUp = change > 0;

        return (
          <div
            className={cn(
              "price-change",
              isTrendingUp ? "text-green-500" : "text-red-500",
            )}
          >
            <p className="flex items-center gap-1">
              {isTrendingUp ? (
                <TrendingUp width={16} height={16} />
              ) : (
                <TrendingDown width={16} height={16} />
              )}
              {change.toFixed(2)}%
            </p>
          </div>
        );
      },
    },

    {
      header: "Price",
      cellClassName: "price-cell",
      cell: (coin) =>
        "₹" +
        coin.item.data.price.toLocaleString("en-IN", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }),
    },
  ];

  try {
    trendingData = await fetcher<TrendingResponse>(
      "/search/trending",
      undefined,
      300,
    );
  } catch (error) {
    console.error(error);
  }

  if (!trendingData) {
    return <div>Failed to load trending coins</div>;
  }

  return (
    <div id="trending-coins">
      <h4>Trending Coins</h4>

      <DataTable
        data={trendingData.coins.slice(0, 6)}
        columns={columns}
        rowKey={(coin) => coin.item.id}
        tableClassName="trending-coins-table"
        headerCellClassName="py-3!"
        bodyCellClassName="py-2!"
      />
    </div>
  );
};

export default TrendingCoins;

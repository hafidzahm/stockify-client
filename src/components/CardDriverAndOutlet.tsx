import { OrderStatus } from "@/types";
import { BadgeStatusColor } from "./BadgeStatusColor";
import { Card, CardContent } from "./ui/card";

export interface Statistics {
  requested?: number;
  approved: number;
  delivery?: number;
  completed?: number;
  rejected?: number;
}

type CardLogoAndName = {
  logo: string;
  name: string;
  statistics: Statistics | undefined;
};

export default function CardDriverAndOutlet({
  logo,
  name,
  statistics,
}: CardLogoAndName) {
  return (
    <Card className="bg-secondary-background py-0">
      <CardContent>
        <div className="flex items-start gap-4 p-4 w-full font-[family-name:Montserrat]">
          <div className="size-14 shrink-0 rounded-full border-2 border-border flex items-center justify-center text-lg font-semibold overflow-hidden lg:size-16">
            <img
              src={logo}
              className="w-full h-full object-cover rounded-full"
            />
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="text-lg font-bold mb-1 text-gray-900">{name}</h2>
            <p>Order summary:</p>
            <div className="mt-2 flex flex-wrap font-normal gap-x-4 gap-y-2">
              {statistics &&
                Object.entries(statistics).map(([key, value]) => {
                  return (
                    <div key={key} className="flex items-center gap-1">
                      <span className="">{value}</span>
                      <BadgeStatusColor status={key as OrderStatus} />
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

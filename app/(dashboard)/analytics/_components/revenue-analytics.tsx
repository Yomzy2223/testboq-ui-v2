import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { revenueAnalytics } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import { DollarSign, TrendingUp, CreditCard } from "lucide-react";

export function RevenueAnalytics() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Revenue Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-lg bg-green-50 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="h-4 w-4 text-green-600" />
              <span className="text-sm font-medium text-green-900">
                This Month
              </span>
            </div>
            <div className="text-2xl font-bold text-green-900">
              {formatCurrency(revenueAnalytics.monthRevenue)}
            </div>
          </div>

          <div className="p-4 rounded-lg bg-blue-50 border border-blue-200">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Growth</span>
            </div>
            <div className="text-2xl font-bold text-blue-900">
              +{revenueAnalytics.revenueGrowth.monthly}%
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div>
          <h4 className="text-sm font-medium mb-3">Payment Methods</h4>
          <div className="space-y-2">
            {Object.entries(revenueAnalytics.paymentMethodDistribution).map(
              ([method, count]) => {
                const total =
                  revenueAnalytics.successfulTransactions;
                const percentage = ((count / total) * 100).toFixed(1);

                return (
                  <div key={method}>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <div className="flex items-center gap-2">
                        <CreditCard className="h-4 w-4 text-muted-foreground" />
                        <span>{method}</span>
                      </div>
                      <span className="text-muted-foreground">
                        {count} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full h-2 bg-zinc-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              }
            )}
          </div>
        </div>

        {/* Transaction Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div>
            <div className="text-sm text-muted-foreground">Total Transactions</div>
            <div className="text-xl font-bold">
              {revenueAnalytics.totalTransactions}
            </div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Avg. Value</div>
            <div className="text-xl font-bold">
              {formatCurrency(revenueAnalytics.averageTransactionValue)}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

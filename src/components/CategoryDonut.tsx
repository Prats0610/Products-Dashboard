"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

type Props = {
  categories: { name: string; count: number }[];
};

const COLORS = [
  "#8884d8",
  "#82ca9d",
  "#ffc658",
  "#ff7f50",
  "#00C49F",
  "#FFBB28",
];

export default function CategoryDonut({ categories }: Props) {
  const categoryArray = Object.entries(categories || {}).map(
    ([name, count]) => ({
      name,
      count,
    })
  );
  const total = categoryArray.reduce((acc, c) => acc + Number(c.count), 0);

  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow-md p-4">
      <h3 className="text-lg font-semibold mb-4">Categories</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categoryArray}
              dataKey="count"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={5}
              label
            >
              {categoryArray.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number, name: string, props: any) => {
                const percent = ((value / total) * 100).toFixed(1);
                return [`${value} products (${percent}%)`, props.payload.name];
              }}
              contentStyle={{
                backgroundColor: "white",
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "6px 10px",
                fontSize: "14px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

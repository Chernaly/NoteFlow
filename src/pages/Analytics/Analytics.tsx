import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useKeywordStats } from '../../hooks/useKeywordStats';

const tooltipStyle = {
  backgroundColor: 'var(--tooltip-bg, #fff)',
  border: '1px solid var(--tooltip-border, #e5e7eb)',
  borderRadius: '8px',
  fontSize: '13px',
};

export default function Analytics() {
  const { keywords, tagDistribution, categoryDistribution } = useKeywordStats();

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">数据统计</h1>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        查看笔记关键词频率、标签分布和分类统计
      </p>

      {/* Keyword bar chart */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 mb-6">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
          高频关键词 Top {keywords.length}
        </h2>
        {keywords.length === 0 ? (
          <p className="text-gray-400 text-sm py-8 text-center">暂无数据，请先创建笔记</p>
        ) : (
          <ResponsiveContainer width="100%" height={Math.max(300, keywords.length * 30)}>
            <BarChart layout="vertical" data={keywords} margin={{ left: 60 }}>
              <XAxis type="number" tick={{ fontSize: 12 }} />
              <YAxis
                type="category"
                dataKey="word"
                width={55}
                tick={{ fontSize: 12 }}
              />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tag distribution pie chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            标签分布
          </h2>
          {tagDistribution.length === 0 ? (
            <p className="text-gray-400 text-sm py-8 text-center">暂无标签数据</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={tagDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="count"
                  nameKey="name"
                  label={({ name, value }) => `${name} (${value})`}
                >
                  {tagDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Category distribution bar chart */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-4">
            分类统计
          </h2>
          {categoryDistribution.length === 0 ? (
            <p className="text-gray-400 text-sm py-8 text-center">暂无分类数据</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryDistribution} margin={{ left: 20 }}>
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {categoryDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}

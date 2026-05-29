export default function PorscheDashboard() {
  const kpis = [
    {
      title: 'Total Sales',
      value: '1,284',
      growth: '+12.5%',
    },
    {
      title: 'Total Revenue',
      value: 'R$ 148.2M',
      growth: '+8.1%',
    },
    {
      title: 'Average Ticket',
      value: 'R$ 115K',
      growth: '+3.4%',
    },
    {
      title: 'Leading City',
      value: 'São Paulo',
      growth: '+15.2%',
    },
  ]

  const topModels = [
    { model: '911', sales: 320 },
    { model: 'Cayenne', sales: 290 },
    { model: 'Macan', sales: 260 },
    { model: 'Taycan', sales: 210 },
    { model: 'Panamera', sales: 180 },
  ]

  const cities = [
    {
      city: 'São Paulo',
      model: '911',
      revenue: 'R$ 42.1M',
    },
    {
      city: 'Rio de Janeiro',
      model: 'Cayenne',
      revenue: 'R$ 28.5M',
    },
    {
      city: 'Belo Horizonte',
      model: 'Macan',
      revenue: 'R$ 18.4M',
    },
    {
      city: 'Curitiba',
      model: 'Taycan',
      revenue: 'R$ 15.2M',
    },
  ]

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex">
      {/* Sidebar */}
      <aside className="w-72 border-r border-white/10 bg-black/40 backdrop-blur-xl p-6 flex flex-col justify-between">
        <div>
          <div className="mb-12">
            <h1 className="text-3xl font-light tracking-[0.3em] uppercase">
              Porsche
            </h1>
            <p className="text-sm text-white/50 mt-2">
              Market Intelligence
            </p>
          </div>

          <nav className="space-y-3">
            {['Overview', 'Models', 'Cities', 'Financial', 'Insights'].map(
              (item) => (
                <button
                  key={item}
                  className="w-full text-left px-4 py-3 rounded-2xl bg-white/5 hover:bg-[#D5001C] transition-all duration-300 text-white/80 hover:text-white"
                >
                  {item}
                </button>
              )
            )}
          </nav>

          <div className="mt-12 space-y-5">
            <div>
              <label className="text-sm text-white/50 block mb-2">
                Porsche Model
              </label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-[#D5001C]">
                <option>All Models</option>
                <option>911</option>
                <option>Cayenne</option>
                <option>Macan</option>
                <option>Taycan</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-white/50 block mb-2">
                Model Year
              </label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-[#D5001C]">
                <option>2026</option>
                <option>2025</option>
                <option>2024</option>
                <option>2023</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-white/50 block mb-2">
                City
              </label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-[#D5001C]">
                <option>All Cities</option>
                <option>São Paulo</option>
                <option>Rio de Janeiro</option>
                <option>Belo Horizonte</option>
              </select>
            </div>

            <div>
              <label className="text-sm text-white/50 block mb-2">
                Pay Method
              </label>
              <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 outline-none focus:border-[#D5001C]">
                <option>All Methods</option>
                <option>Cash</option>
                <option>Financing</option>
                <option>Leasing</option>
              </select>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#D5001C]/30 to-white/5 p-5 border border-white/10">
          <p className="text-sm text-white/60 mb-2">AI Insight</p>
          <h3 className="text-lg font-medium leading-relaxed">
            Taycan sales increased 24% in premium urban regions.
          </h3>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10" />

          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=2070&auto=format&fit=crop"
            alt="Porsche"
            className="w-full h-[340px] object-cover opacity-50"
          />

          <div className="absolute inset-0 z-20 p-10 flex flex-col justify-end">
            <p className="uppercase tracking-[0.3em] text-sm text-white/60 mb-3">
              Executive Dashboard
            </p>
            <h1 className="text-6xl font-light max-w-3xl leading-tight">
              Porsche Sales Intelligence
            </h1>
          </div>
        </section>

        <div className="p-8 space-y-8">
          {/* KPIs */}
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {kpis.map((kpi) => (
              <div
                key={kpi.title}
                className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:border-[#D5001C]/50 transition-all duration-300"
              >
                <p className="text-sm text-white/50 mb-4">{kpi.title}</p>

                <div className="flex items-end justify-between">
                  <h2 className="text-4xl font-light">{kpi.value}</h2>
                  <span className="text-[#D5001C] text-sm font-medium">
                    {kpi.growth}
                  </span>
                </div>
              </div>
            ))}
          </section>

          {/* Charts Section */}
          <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Top Models */}
            <div className="xl:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-white/50 mb-2">
                    Performance Analysis
                  </p>
                  <h2 className="text-2xl font-light">
                    Top Selling Models
                  </h2>
                </div>
              </div>

              <div className="space-y-5">
                {topModels.map((item) => (
                  <div key={item.model}>
                    <div className="flex justify-between text-sm mb-2">
                      <span>{item.model}</span>
                      <span>{item.sales} sales</span>
                    </div>

                    <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#D5001C] to-red-300"
                        style={{ width: `${item.sales / 4}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Insights */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 flex flex-col justify-between">
              <div>
                <p className="text-sm text-white/50 mb-2">
                  Strategic Insights
                </p>

                <h2 className="text-2xl font-light mb-8">
                  Market Intelligence
                </h2>
              </div>

              <div className="space-y-5">
                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-white/60 text-sm mb-2">
                    SUV Dominance
                  </p>
                  <h3 className="text-lg leading-relaxed">
                    Cayenne leads premium SUV sales in metropolitan cities.
                  </h3>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-white/60 text-sm mb-2">
                    Electric Growth
                  </p>
                  <h3 className="text-lg leading-relaxed">
                    Taycan achieved the highest annual growth rate.
                  </h3>
                </div>

                <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-white/60 text-sm mb-2">
                    Premium Market
                  </p>
                  <h3 className="text-lg leading-relaxed">
                    São Paulo maintains the highest luxury vehicle demand.
                  </h3>
                </div>
              </div>
            </div>
          </section>

          {/* City Table */}
          <section className="bg-white/5 border border-white/10 rounded-3xl p-8 overflow-hidden">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-sm text-white/50 mb-2">
                  Regional Performance
                </p>
                <h2 className="text-2xl font-light">
                  Sales by City
                </h2>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/50 text-sm">
                    <th className="pb-4 font-normal">City</th>
                    <th className="pb-4 font-normal">Top Model</th>
                    <th className="pb-4 font-normal">Revenue</th>
                    <th className="pb-4 font-normal">Performance</th>
                  </tr>
                </thead>

                <tbody>
                  {cities.map((item) => (
                    <tr
                      key={item.city}
                      className="border-b border-white/5 hover:bg-white/5 transition-all"
                    >
                      <td className="py-5 text-lg">{item.city}</td>
                      <td className="py-5 text-white/70">{item.model}</td>
                      <td className="py-5">{item.revenue}</td>
                      <td className="py-5">
                        <span className="px-4 py-2 rounded-full bg-[#D5001C]/20 text-[#ff4b63] text-sm">
                          High Demand
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}

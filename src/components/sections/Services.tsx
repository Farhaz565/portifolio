const SERVICES = [
  {
    title: 'Website Migration',
    tags: ['Web Migration', 'Optimization', 'Framer Rebuild']
  },
  {
    title: 'Framer Templates',
    tags: ['Startup', 'Agency', 'SaaS']
  },
  {
    title: 'Frontend Development',
    tags: ['UI Dev', 'Responsive Layouts', 'Web Performance']
  },
  {
    title: 'Product Consulting',
    tags: ['Product Direction', 'Web Strategy', 'Technical Guidance']
  }
];

export const Services = () => {
  return (
    <section className="py-24">
      <h2 className="text-6xl md:text-8xl font-bold tracking-tighter-max mb-16">
        Services
      </h2>
      
      <div className="flex flex-col">
        {SERVICES.map((service, i) => (
          <div key={i} className="flex flex-col md:flex-row md:items-center justify-between py-10 border-b border-black/10 last:border-0 group cursor-pointer hover:px-4 transition-all duration-300">
            <h3 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 md:mb-0 group-hover:opacity-60 transition-opacity">
              {service.title}
            </h3>
            <div className="flex flex-wrap gap-2 md:gap-4 items-center opacity-60">
              {service.tags.map((tag, j) => (
                <div key={j} className="flex items-center gap-2 md:gap-4">
                  <span className="text-sm font-medium">{tag}</span>
                  {j < service.tags.length - 1 && <span className="w-1 h-1 rounded-full bg-black/40" />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

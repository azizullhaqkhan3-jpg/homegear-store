import { benefitsData } from "./BenefitsData";

function Benefits() {
  return (
    <section id="about" className="bg-white px-4 py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <span className="font-bold uppercase tracking-widest text-fuchsia-600">
            {benefitsData.subtitle}
          </span>

          <h2 className="mt-3 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            {benefitsData.title}
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-gray-500">
            {benefitsData.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {benefitsData.items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group rounded-2xl border border-gray-100 bg-gradient-to-br from-pink-50 to-purple-50 p-7 text-center transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-fuchsia-600 to-purple-600 text-white shadow-lg transition group-hover:rotate-6">
                  <Icon size={30} />
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-gray-900">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
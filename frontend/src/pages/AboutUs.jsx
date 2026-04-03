import React from "react";

// ABOUT: A single-file React component (TailwindCSS classes) that reproduces
// the layout shown in the image. Replace image src paths with your actual
// images (public folder or imports).

export default function AboutUs() {
  return (
    <div className="bg-[#f9fafb] text-gray-800">
      {/* Header with bread strip */}
      <header className="pt-[120px] pb-6 text-center bg-gradient-to-b from-[#eef2ff] to-white">
        <h1 className="text-4xl font-extrabold tracking-tight">About Us</h1>
        <p className="max-w-2xl mx-auto text-gray-500 mt-3">
          We bake with heart — fresh bread, every morning. Simple ingredients,
          artisan techniques, and a long tradition of goodness.
        </p>
        <div className="mt-8">
          {/* horizontal bread-image strip: put a wide image in public/assets/bread-strip.jpg */}
          <img
            src="src/assets/images/bread-strip.jpg"
            alt="bread strip"
            className="mx-auto w-full max-w-5xl rounded-md shadow-sm mt-6"
            style={{ objectFit: "cover", height: 160 }}
          />
        </div>
      </header>

      {/* Main card section: image + info card */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 -mt-6">
        <div className="bg-white rounded-xl shadow-md p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center">
          {/* Owner image */}
          <div className="flex-shrink-0 w-full md:w-1/2">
            <img
              src="src/assets/images/bakery-owner.jpg"
              alt="bakery owner"
              className="rounded-lg w-full h-64 md:h-72 object-cover shadow-inner"
            />
          </div>

          {/* Info card */}
          <div className="w-full md:w-1/2 bg-[#f7faf8] rounded-lg p-6 md:p-8 shadow-sm">
            <h2 className="text-2xl font-bold mb-3">Home Sweet Bakery</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Fusce molestie nisl vel rutrum molestie. Aliquam ut justo diam. Duis
              vel sem sapien. Aenean a blandit dui, nec scelerisque neque.
              Maecenas facilisis pulvinar placerat. Morbi vitae felis metus.
            </p>

            <div className="mt-4">
              <h3 className="font-semibold">Opening Hours :</h3>
              <ul className="text-sm text-gray-600 mt-2">
                <li>Monday - Friday: <span className="font-medium">09:00 - 16:00</span></li>
                <li>Saturday - Sunday: <span className="font-medium">10:00 - 19:00</span></li>
              </ul>
            </div>

            <div className="flex items-center gap-3 mt-5">
              <button className="px-4 py-2 rounded-full bg-amber-500 text-white text-sm">Visit Us</button>
              <div className="flex gap-3 ml-auto">
                <button className="w-9 h-9 rounded-full bg-white border flex items-center justify-center">f</button>
                <button className="w-9 h-9 rounded-full bg-white border flex items-center justify-center">in</button>
                <button className="w-9 h-9 rounded-full bg-white border flex items-center justify-center">t</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Hero fresh bread section */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 mt-12">
        <div className="flex flex-col-reverse md:flex-row items-center gap-8">
          <div className="md:w-1/2">
            <h3 className="text-3xl font-bold mb-3">Freshly Baked Bread Every Morning</h3>
            <p className="text-gray-600 mb-4">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
              tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            <button className="px-4 py-2 rounded-full bg-amber-500 text-white">Visit Us</button>
          </div>

          <div className="md:w-1/2">
            <img
              src="src/assets/images/loaves.jpg"
              alt="loaves"
              className="w-full h-80 object-cover rounded-lg shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Benefits section */}
      <section className="max-w-6xl mx-auto px-6 md:px-8 lg:px-12 mt-20 mb-20">
        <div className="text-center mb-8">
          <h4 className="text-2xl font-bold">Benefits Of Breads</h4>
          <p className="text-gray-500 mt-2">Small paragraph describing the benefits and quality of our breads.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* left cards */}
          <div className="space-y-4">
            <div className="bg-[#fff7ed] p-4 rounded-lg">There's so much choice<br/><span className="text-sm text-gray-500">Various kinds available</span></div>
            <div className="bg-[#fff7ed] p-4 rounded-lg">It tastes great<br/><span className="text-sm text-gray-500">Crafted with love</span></div>
            <div className="bg-[#fff7ed] p-4 rounded-lg">Prebiotic properties<br/><span className="text-sm text-gray-500">Good for gut</span></div>
          </div>

          {/* center image */}
          <div className="flex justify-center">
            <img src="src/assets/images/center-bread.jpg" alt="round bread" className="w-48 h-48 object-cover rounded-full shadow-md" />
          </div>

          {/* right cards */}
          <div className="space-y-4">
            <div className="bg-[#fff7ed] p-4 rounded-lg">Fuel for longer<br/><span className="text-sm text-gray-500">Sustained energy</span></div>
            <div className="bg-[#fff7ed] p-4 rounded-lg">Folic acid boost<br/><span className="text-sm text-gray-500">Nutrient rich</span></div>
            <div className="bg-[#fff7ed] p-4 rounded-lg">It's cost effective<br/><span className="text-sm text-gray-500">Affordable goodness</span></div>
          </div>
        </div>
      </section>

      <footer className="text-center py-8 text-sm text-gray-500">© {new Date().getFullYear()} Home Sweet Bakery</footer>
    </div>
  );
}
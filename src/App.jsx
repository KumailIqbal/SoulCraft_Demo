export default function App() {
  return (
    <div className="font-main text-[#383737]">
      {/* NAVBAR */}
      <header className="w-full bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          <nav className="flex gap-10 items-center text-sm uppercase tracking-widest text-gray-700">
            <a href="#about">About</a>
            <a href="#values">Values</a>
            <a href="#services">Services</a>
          </nav>

          <div
            className="absolute left-1/2 transform -translate-x-1/2 text-2xl font-bold"
            aria-label="logo"
          >
            soul craft
          </div>

          <div className="flex items-center gap-8">
            <a
              href="#milestones"
              className="text-sm uppercase tracking-widest text-gray-700"
            >
              Milestones
            </a>
            <a
              href="#menu"
              className="text-sm uppercase tracking-widest text-gray-700"
            >
              Menu
            </a>
            <button className="bg-[#E76666] text-white px-5 py-2 rounded-full text-sm">
              Get In Touch
            </button>
          </div>
        </div>
      </header>

      {/* HERO - full width photo */}
      <section className="w-full">
        <img
          src="/images/soulcraft_image1.png"
          alt="hero"
          className="w-full h-[520px] object-cover"
        />
      </section>

      {/* Welcome / Intro split */}
      <section className="grid grid-cols-1 md:grid-cols-2 py-24 items-center">
        {/* Left Content */}
        <div className="flex items-center justify-center px-6 md:px-16 py-16">
          <div className="max-w-lg text-center md:text-left">
            <p className="text-[#C69D46] tracking-widest text-sm uppercase mb-4">
              Welcome to Soul Craft
            </p>
            <h2 className="text-[#C69D46] text-5xl md:text-6xl font-medium font-secondary leading-tight mb-6">
              Catering & <br /> Events
            </h2>
            <p className="text-gray-700 leading-relaxed mb-10">
              Soul Craft offers comprehensive catering solutions for Schools and
              Corporates. We are committed to providing a world class culinary
              experience serving wholesome, nutritious and healthy vegetarian
              meals. Our corporate and institutional partnership programs are
              curated at a reasonable and sustainable cost structure.
            </p>
            <a
              href="#"
              className="inline-block bg-[#E74C3C] text-white px-6 py-3 rounded-full font-semibold tracking-wide hover:bg-[#c0392b] transition"
            >
              GET IN TOUCH
            </a>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative w-full h-full">
          <img
            src="/images/soulcraft_image2.png"
            alt="Catering and Events"
            className="w-full h-full object-cover rounded-tl-[200px]"
          />
        </div>
      </section>

      {/* Values / Essence & Beliefs */}
      <section
        id="values"
        className="max-w-7xl mx-auto px-6 lg:px-12 py-24 text-center"
      >
        <p className="text-xs text-yellow-600 uppercase tracking-widest">
          Our Core Values
        </p>
        <h3 className="text-5xl font-secondary text-[#C69D46] mt-4">
          Essence & Beliefs
        </h3>

        <div className="mt-16 grid lg:grid-cols-3 gap-8 items-start">
          <div className="text-left">
            <h4 className="text-[#C69D46] font-semibold text-lg">
              Customizable Menus
            </h4>
            <p className="text-sm text-gray-600 mt-3">
              We offer a variety of customizable menus to suit the preferences
              and dietary requirements of our clients. Our chefs are experienced
              in preparing a wide range of cuisines, ensuring diverse and
              flavourful meals.
            </p>

            <h4 className="text-[#C69D46] font-semibold text-lg mt-8">
              Our Ingredients
            </h4>
            <p className="text-sm text-gray-600 mt-3">
              We source our ingredients from trusted suppliers, prioritizing
              freshness, and quality. We do not use artificial colours,
              preservatives or additives. Our culinary team takes pride in
              preparing meals with care and attention to detail.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-80 h-[420px] overflow-hidden rounded-tl-[250px] rounded-tr-[250px]">
              <img
                src="/images/soulcraft_image3.jpg"
                alt="dish"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="text-left">
            <h4 className="text-[#C69D46] font-semibold text-lg">
              Nutritional Focus
            </h4>
            <p className="text-sm text-gray-600 mt-3">
              Our commitment to providing healthy and nutritious meals is
              reflected in our menu planning. We work closely with nutritionists
              to ensure that our offerings meet the highest nutritional
              standards.
            </p>

            <h4 className="text-[#C69D46] font-semibold text-lg mt-8">
              Quality Assurance
            </h4>
            <p className="text-sm text-gray-600 mt-3">
              We are equipped with an A++ rated, internationally benchmarked
              kitchen. The staff is dedicated to upholding strict hygiene and
              food safety measures, and maintaining quality control procedures.
              We meet the FSSAI requirements.
            </p>
          </div>
        </div>
      </section>

      {/* What We Do / Services banner */}
      <section className="w-full">
        <img
          src="/images/soulcraft_image4.jpg"
          alt="banner"
          className="w-full h-[500px] object-cover"
        />
        <div className="max-w-7xl mx-auto -mt-20 px-6 text-center lg:px-12 bg-white py-12 rounded-t-full">
          <p className="text-xs text-[#C69D46] uppercase tracking-widest">
            Our Services
          </p>
          <h3 className="text-5xl font-secondary text-[#C69D46] mt-2">
            What We Do
          </h3>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {/** Placeholder icons */}
            <div>
              <div className="mb-4 text-3xl">🍽️</div>
              <h5 className="text-[#C69D46] font-semibold">Daily Meals</h5>
              <p className="text-sm text-gray-600 mt-2">
                Convenient and tasty meal plans for breakfast, lunch, and snacks
                to fuel your day
              </p>
            </div>

            <div>
              <div className="mb-4 text-3xl">🎉</div>
              <h5 className="text-[#C69D46] font-semibold">Private Events</h5>
              <p className="text-sm text-gray-600 mt-2">
                Make your events unforgettable with our personalized catering
              </p>
            </div>

            <div>
              <div className="mb-4 text-3xl">🏪</div>
              <h5 className="text-[#C69D46] font-semibold">
                Tuck Shops & Kiosks
              </h5>
              <p className="text-sm text-gray-600 mt-2">
                Your go-to spot for quick and delicious snacks
              </p>
            </div>

            <div>
              <div className="mb-4 text-3xl">🥐</div>
              <h5 className="text-[#C69D46] font-semibold">Bakery</h5>
              <p className="text-sm text-gray-600 mt-2">
                Artisan breads and pastries, baked to perfection
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Milestones section */}
      <section className="w-full py-20">
        <img
          src="/images/soulcraft_image5.jpg"
          alt="salad"
          className="w-full h-[500px] object-cover rounded"
        />
        <div className="text-center">
          <p className="text-xs text-[#C69D46] uppercase tracking-widest">
            Highlights
          </p>
          <h3 className="text-5xl font-secondary text-[#C69D46] mt-2">
            Our Milestones
          </h3>
        </div>

        <div className="bg-amber-50 max-w-7xl mx-auto px-6 lg:px-12 mt-8 p-8 grid grid-cols-1 md:grid-cols-3 text-center gap-6 rounded">
          <div>
            <div className="text-4xl font-bold text-[#C69D46]">5000+</div>
            <div className="text-sm text-gray-600 mt-2">Daily Meals Served</div>
          </div>

          <div>
            <div className="text-4xl font-bold text-[#C69D46]">70+</div>
            <div className="text-sm text-gray-600 mt-2">
              Full Time Employees
            </div>
          </div>

          <div>
            <div className="text-4xl font-bold text-[#C69D46]">200+</div>
            <div className="text-sm text-gray-600 mt-2">Bespoke Events</div>
          </div>
        </div>
      </section>

      {/* Menu / Culinary Creations split with brown background */}

      <section className="grid grid-cols-1 md:grid-cols-2 pb-35">
        {/* Left Section */}
        <div className="bg-[#6B3F2D] flex items-center justify-center px-6 md:px-16 py-16">
          <div className="max-w-md">
            {/* Subtitle */}
            <p className="text-[#C69D46] tracking-widest text-sm uppercase mb-4">
              Our Menu
            </p>

            {/* Title */}
            <h2 className="text-[#C69D46] text-5xl md:text-6xl font-medium font-secondary leading-tight mb-6">
              Culinary Creations
            </h2>

            {/* Description */}
            <p className="text-white/90 leading-relaxed mb-12">
              Explore diverse dishes on our menu, crafted to delight every
              palate. From classics to innovative specialties, there’s something
              for everyone at Soul Craft.
            </p>

            {/* Arrow Link */}
            <a
              href="#"
              className="inline-flex items-center text-[#C69D46] text-lg tracking-wide hover:underline"
            >
              <span className="mr-2">Explore Menu</span>
              <span className="text-2xl">→</span>
            </a>
          </div>
        </div>

        {/* Right Section (Image) */}
        <div className="w-full h-full">
          <img
            src="/images/soulcraft_image6.jpg"
            alt="Culinary Creations"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Contact banner and form */}
      <section className="w-full">
        <img
          src="/images/soulcraft_image7.png"
          alt="contact-banner"
          className="w-full h-[500px] object-cover"
        />

        <div className="max-w-7xl mx-auto -mt-20 px-6 lg:px-12 bg-white py-12 text-center rounded-t-full">
          <p className="text-xs text-[#C69D46] uppercase tracking-widest">
            Contact Us
          </p>
          <h3 className="text-5xl font-secondary text-[#C69D46] mt-2">
            Get In Touch
          </h3>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="text-center lg:text-left">
              <div className="text-4xl">🍴</div>
              <p className="mt-6 text-gray-600">
                We'd love to hear from you! Reach out for any questions about
                our services, our team is here to assist you!
              </p>

              <div className="mt-8 text-center lg:text-left text-[#C69D46] font-semibold">
                +91 0000000000
                <br />
                info@soulcraft.com
              </div>
            </div>

            <form className="space-y-4 bg-white p-6">
              <input
                className="w-full rounded-full py-3 px-4 bg-amber-50 placeholder-yellow-800"
                placeholder="Name*"
              />
              <input
                className="w-full rounded-full py-3 px-4 bg-amber-50 placeholder-yellow-800"
                placeholder="Email ID*"
              />
              <input
                className="w-full rounded-full py-3 px-4 bg-amber-50 placeholder-yellow-800"
                placeholder="Phone Number*"
              />
              <textarea
                className="w-full rounded-lg py-4 px-4 bg-amber-50 placeholder-yellow-800"
                rows={5}
                placeholder="Remarks"
              />
              <button className="bg-[#E76666] text-white px-6 py-2 rounded-full">
                Submit
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-800 text-gray-300 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center text-sm">
          <div>© 2024 Soul Craft. All Rights Reserved.</div>
          <div>Site by : DND</div>
          <div>www.soulcraft.org.in</div>
        </div>
      </footer>
    </div>
  );
}

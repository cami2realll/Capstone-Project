import { useState } from "react";

function FoodCard({ name, emoji, extra }) {
  // ❤️ LIKE COUNT
  const [likes, setLikes] = useState(0);

  // 📖 SHOW MORE TOGGLE
  const [showMore, setShowMore] = useState(false);

  return (
    <div className="bg-pink-900/30 p-4 rounded-xl shadow-md text-center">

      {/* 🍔 FOOD NAME */}
      <h3 className="text-lg font-bold">
        {emoji} {name}
      </h3>

      {/* 📖 SHOW MORE BUTTON */}
      <button
        onClick={() => setShowMore(!showMore)}
        className="mt-2 text-pink-300 hover:text-white"
      >
        {showMore ? "Show Less 🤔" : "Show More 🤓"}
      </button>

      {/* ✨ EXTRA INFO */}
      {showMore && (
        <p className="mt-2 text-sm text-pink-200">
          {extra}
        </p>
      )}

      {/* ❤️ LIKE BUTTON */}
      <button
        onClick={() => setLikes(likes + 1)}
        className="mt-3 bg-pink-500 px-3 py-1 rounded-full text-black hover:bg-pink-400"
      >
        ❤️ {likes}
      </button>

    </div>
  );
}

function Food() {
  return (
    <div>

      {/* 🍓 SECTION TITLE */}
      <h2 className="text-xl font-bold mb-4 text-center">
        About Cami
      </h2>

      {/* 📦 CARDS GRID */}
      <div className="grid grid-cols-2 gap-4">

        <FoodCard
          name="From?"
          emoji="⋆˚✿˖°"
          extra="Oakland, CA!"
        />

        <FoodCard
          name="Sports?"
          emoji="🏃"
          extra="Track and boxing!"
        />

        <FoodCard
          name="Hobbies?"
          emoji="✎𓂃"
          extra="Drawing, gaming, and eating!"
        />

        <FoodCard
          name="Fav foods"
          emoji="✧"
          extra="Pizza, seafood, icecream"
        />

        <FoodCard
          name="Education?"
          emoji="⋆˚✮˖°⋆｡🖥️˖ ࣪ ⊹⋆.˚"
          extra="Tuskegee University"
        />

      </div>
    </div>
  );
}

export default Food;
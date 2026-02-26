// import React, { useEffect, useState } from "react";
// import "./App.css";

// const App = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     fetch("https://699d9db783e60a406a46e9be.mockapi.io/Talabalar")
//       .then((res) => res.json())
//       .then((data) => {
//         setData(data);
//         console.log(data);
//       })
//       .catch((err) => console.log("Xato:", err));
//   }, []);
//   // e.preventDefault()
//   const filterData = data.filter((el) =>
//     el.name.toLowerCase().includes(search.toLowerCase()),
//   );

//   const handleSubmit = (e) => {
//     e.preventDefault();
//   };
//   const highlightText = (text, search) => {
//     if (!search) return text;

//     const parts = text.split(new RegExp(`(${search})`, "gi"));

//     return parts.map((part, i) =>
//       part.toLowerCase() === search.toLowerCase() ? (
//         <span
//           key={i}
//           className="
//             bg-yellow-300
//             text-black
//             px-1
//             rounded
//             animate-pulse
//             "
//         >
//           {part}
//         </span>
//       ) : (
//         part
//       ),
//     );
//   };

//   return (
//     <>
//       <form onSubmit={handleSubmit}>
//         <input
//           className="border"
//           type="text"
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           placeholder="Ism bo'yicha qidiruv..."
//         />
//         {/* <input type="file" /> */}
//         <button type="submit">ASDASDASDASD</button>
//       </form>
//       <ul>
//         {filterData.map((el) => (
//           <li key={el.id}>
//             <img src={el.avatar} alt={el.name} width={300} />
//             <h2 className="text-3xl text-blue-800">
//               {highlightText(el.name, search)}
//             </h2>
//             <b>{el.createdAt}</b>
//           </li>
//         ))}
//       </ul>
//       {/* {filteredData.length === 0 && search && (
//           <p className="text-center text-red-500 mt-8">Hech narsa topilmadi...</p>
//         );
//       } */}
//     </>
//   );
// };
// export default App;
// ---------------------------------------------------------------------------------------------------------------------------
import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://699d9db783e60a406a46e9be.mockapi.io/Talabalar")
      .then((res) => res.json())
      .then((data) => setData(data))
      .catch((err) => console.log("Xato:", err));
  }, []);

  const filterData = data.filter((el) =>
    el.name.toLowerCase().includes(search.toLowerCase()),
  );

  const highlightText = (text, search) => {
    if (!search) return text;

    const parts = text.split(new RegExp(`(${search})`, "gi"));

    return parts.map((part, i) =>
      part.toLowerCase() === search.toLowerCase() ? (
        <span
          key={i}
          className="
            bg-amber-400
            text-blue-800
            px-1
            rounded
            animate-pulse
            "
        >
          {part}
        </span>
      ) : (
        part
      ),
    );
  };

  return (
    <div className="min-h-screen bg-gray-600 p-10">
      {/* Search */}
      <h3 className="text-5xl font-bold text-gray-300 text-center mb-6">
        {filterData.length}
      </h3>

      <form className="flex justify-center gap-4 mb-12">
        <input
          className="
          px-6 py-3
          rounded-xl
          bg-white/60
          backdrop-blur-md
          border
          outline-none
          transition
          duration-300
          focus:scale-105
          focus:bg-white
          shadow-lg
          text-2xl
          "
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Ism bo'yicha qidiruv..."
        />

        <button
          className="
          px-6 py-3
          rounded-xl
          bg-gray-700
          text-white
          transition
          duration-300
          hover:bg-gray-900
          hover:scale-110
          active:scale-95
          shadow-lg
          "
        >
          Qidirish
        </button>
      </form>

      {/* Cards */}

      <div className="grid md:grid-cols-3 gap-10">
        {filterData.length > 0 ? (
          filterData.map((el) => (
            <div
              key={el.id}
              className="
              bg-white/40
              backdrop-blur-lg
              border
              border-white/30
              rounded-3xl
              p-5
              shadow-xl
              transition
              duration-500
              hover:-translate-y-2
              hover:shadow-2xl
              relative
              overflow-hidden
              group
              "
            >
              {/* after gradient */}
              <div
                className="
                absolute
                inset-0
                bg-gradient-to-r
                from-transparent
                via-white/40
                to-transparent
                translate-x-[-100%]
                group-hover:translate-x-[100%]
                transition
                duration-1000
                "
              />

              <img
                src={el.avatar}
                alt={el.name}
                className="
                w-full
                h-100
                object-cover
                rounded-2xl
                mb-4
                transition
                duration-500
                group-hover:scale-105
                "
              />

              <h2 className="text-2xl font-bold text-white">
                {highlightText(el.name, search)}
              </h2>

              <p className="text-gray-200">{el.createdAt}</p>
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center">
            <h1
              className="
              text-4xl
              text-gray-200
              animate-pulse
              "
            >
              Hech narsa yo'q ⚠️
            </h1>
          </div>
        )}
      </div>
    </div>
  );
};
export default App;
// -------------------------------------------------------------
// import React, { useEffect, useState } from "react";
// import "./App.css";

// const App = () => {
//   const [data, setData] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     fetch("https://699d9db783e60a406a46e9be.mockapi.io/Talabalar")
//       .then((res) => res.json())
//       .then((data) => setData(data));
//   }, []);

//   const filterData = data.filter((el) =>
//     el.name.toLowerCase().includes(search.toLowerCase()),
//   );

//   // Highlight function
//   const highlightText = (text, search) => {
//     if (!search) return text;

//     const parts = text.split(new RegExp(`(${search})`, "gi"));

//     return parts.map((part, i) =>
//       part.toLowerCase() === search.toLowerCase() ? (
//         <span
//           key={i}
//           className="
//             bg-yellow-300
//             text-black
//             px-1
//             rounded
//             animate-pulse
//             "
//         >
//           {part}
//         </span>
//       ) : (
//         part
//       ),
//     );
//   };

//   return (
//     <div className="p-10 bg-gray-200 min-h-screen">
//       <input
//         className="border p-3 rounded-xl mb-10"
//         type="text"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         placeholder="Ism qidirish..."
//       />

//       <div className="grid md:grid-cols-3 gap-8">
//         {filterData.length > 0 ? (
//           filterData.map((el) => (
//             <div key={el.id} className="bg-white p-5 rounded-xl shadow-lg">
//               <img src={el.avatar} alt={el.name} className="rounded-xl mb-3" />

//               <h2 className="text-2xl font-bold">
//                 {highlightText(el.name, search)}
//               </h2>
//             </div>
//           ))
//         ) : (
//           <h1 className="text-3xl text-gray-600">Hech narsa yo'q</h1>
//         )}
//       </div>
//     </div>
//   );
// };

// export default App;

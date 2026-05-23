import logo from "../assets/logo.jpeg"
function Header({ step }) {
  return (
    <div className="w-full border-b bg-white px-10 py-4 flex items-center justify-between">

      <div className="flex items-center gap-4">
            <img
            src={logo}
            alt="logo"
            className="w-16 h-16 object-cover rounded-2xl"
            />
        
        <div>
          <h1 className="text-3xl font-bold">
            Royal Spice
          </h1>

          <p className="text-gray-500">
            Waiter Panel · Order Flow
          </p>
        </div>

      </div>

      <div className="flex gap-2">

        {[1,2,3,4,5,6].map((item) => (
          <div
            key={item}
            className={`w-10 h-2 rounded-full ${
              item <= step
                ? "bg-black"
                : "bg-gray-200"
            }`}
          ></div>
        ))}

      </div>

    </div>
  )
}

export default Header
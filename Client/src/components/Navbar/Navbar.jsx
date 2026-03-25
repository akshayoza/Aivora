import React from "react";

function Navbar() {
  return (
    <main>
      <section className="max-w-1500px">
        <div className="grid grid-cols-2 xl:px-32 lg:px-24 ">
          <div className="flex flex-row gap-4">
            <h1>home</h1>
            <h1>Template</h1>
            <h1>My Resume</h1>
            <h1></h1>
          </div>
          <div>
            <button>Login</button>
            <button>Sign Up</button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Navbar;

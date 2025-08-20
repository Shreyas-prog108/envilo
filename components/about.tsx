"use client";

const About=()=>{
    return(
    <>
    <div className="text-center mt-20 min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 p-8">
    <h1 className="text-gray-900 dark:text-white"><b>Secure Your Secrets with</b></h1>
    <br/>
    <h1 className="text-4xl font-bold align-middle text-indigo-600 dark:text-indigo-400"><b>Envilo</b></h1>
    <p className="text-gray-700 dark:text-gray-300 mt-4">
    Store, manage, and protect your environment variables with military-grade encryption. 
    <br/>
    Built for developers who take security seriously.
    </p>
    <br/>
    <br/>
    <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">Store your Secrets Now</button>
    </div>
    </>
    )
}
export default About;
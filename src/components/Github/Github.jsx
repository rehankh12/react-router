import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData();

  // const [data, setData] = useState([]);
  // useEffect(() => {
  //   fetch("https://api.github.com/users/rehankh12")
  //     .then((response) => response.json())
  //     .then((data) => {
  //       setData(data);
  //     });
  // }, []);
  return (
    <div className="w-full px-4 py-12">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row items-center gap-6">
          <img
            src={data.avatar_url}
            alt="GitHub Profile"
            className="w-32 h-32 rounded-full border-4 border-gray-200"
          />

          <div className="text-center sm:text-left">
            <h1 className="text-3xl font-bold text-gray-900">
              {data.name || data.login}
            </h1>

            <p className="text-gray-500 mt-2">@{data.login}</p>

            <p className="text-gray-700 mt-3">
              {data.bio || "No bio available"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-10">
          <div className="bg-gray-100 p-5 rounded-xl text-center">
            <h2 className="text-2xl font-bold text-blue-600">
              {data.followers}
            </h2>
            <p className="text-gray-600">Followers</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl text-center">
            <h2 className="text-2xl font-bold text-blue-600">
              {data.following}
            </h2>
            <p className="text-gray-600">Following</p>
          </div>

          <div className="bg-gray-100 p-5 rounded-xl text-center">
            <h2 className="text-2xl font-bold text-blue-600">
              {data.public_repos}
            </h2>
            <p className="text-gray-600">Repositories</p>
          </div>
        </div>

        <div className="mt-8 text-gray-700">
          <p>
            <strong>Location:</strong> {data.location || "Not available"}
          </p>
        </div>

        <div className="mt-8">
          <a
            href={data.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-gray-900 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition"
          >
            Visit GitHub Profile
          </a>
        </div>
      </div>
    </div>
  );
}

export default Github;

export const githubInfoLoader = async () => {
  const response = await fetch("https://api.github.com/users/rehankh12");
  return response.json();
};

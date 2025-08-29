"use client";

function error({error}: {error: Error}) {
  console.log(error);
  return <div>throw new an error</div>;
}

export default error;

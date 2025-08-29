"use client";
import {createUser} from "@/utils/action";
import {useFormState, useFormStatus} from "react-dom";

const SubmitButton = () => {
  const {pending} = useFormStatus();
  return (
    <button
      type="submit"
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded capitalize"
      disabled={pending}>
      {pending ? "submitting..." : "submit"}
    </button>
  );
};

function Form() {
  const [message, formAction] = useFormState(createUser, null);
  return (
    <form action={formAction} className={formStyle}>
      {message && <p>{message}</p>}
      <h1 className="text-2xl capitalize mb-4">create user</h1>
      <input
        type="text"
        name="firstName"
        defaultValue="peter"
        className="py-2 px-3 border shadow rounded text-gray-700"
        required
      />
      <input
        type="text"
        name="lastName"
        defaultValue="smith"
        className="py-2 px-3 border shadow rounded text-gray-700"
        required
      />
      <SubmitButton />
    </form>
  );
}

const formStyle = `max-w-lg flex flex-col gap-y-4 shadow rounded p-8`;

export default Form;

import {deleteUser} from "@/utils/action";

function DeleteButton({id}: {id: string}) {
  return (
    <form action={deleteUser}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="bg-red-500 hover:bg-red-700 text-white text-xs p-2 rounded capitalize">
        Delete
      </button>
    </form>
  );
}

export default DeleteButton;

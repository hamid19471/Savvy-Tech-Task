import { useState, type FC } from "react";
import type { ListItemType } from "../../types/list-item.type";
import { Button } from "../../components/button/button";
import { PencilIcon, TrashIcon } from "lucide-react";
import { Modal } from "../../components/modal/modal";
import { AddEditListItemForm } from "./form";

export const ItemCard: FC<
  ListItemType & {
    setListItems: (items: ListItemType[]) => void;
    allItems: ListItemType[];
  }
> = ({ id, title, subtitle, createdAt, setListItems, allItems }) => {
  const [isOpenDeleteModal, setIsOpenDeleteModal] = useState(false);
  const [isOpenEditModal, setIsOpenEditModal] = useState(false);

  const handleEditSubmit = (data: { title: string; subtitle: string }) => {
    const updatedItems = allItems.map((item) =>
      item.id === id ? { ...item, ...data } : item
    );
    setListItems(updatedItems);
  };

  const handleDelete = () => {
    const filtered = allItems.filter((item) => item.id !== id);
    setListItems(filtered);
    setIsOpenDeleteModal(false);
  };

  return (
    <div className="flex items-center justify-between p-4 bg-white rounded-md shadow-md">
      <div className="w-full">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
      <p className="text-sm text-gray-500 w-full">{createdAt}</p>
      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setIsOpenEditModal(true)}
        >
          <PencilIcon className="w-4 h-4" />
        </Button>
        <Button
          variant="danger"
          size="sm"
          onClick={() => setIsOpenDeleteModal(true)}
        >
          <TrashIcon className="w-4 h-4" />
        </Button>
      </div>

      {/* EDIT MODAL */}
      <Modal isOpen={isOpenEditModal} onClose={() => setIsOpenEditModal(false)}>
        <AddEditListItemForm
          initialValues={{ title, subtitle }}
          onSubmit={handleEditSubmit}
          onClose={() => setIsOpenEditModal(false)}
        />
      </Modal>

      {/* DELETE MODAL */}
      <Modal
        isOpen={isOpenDeleteModal}
        onClose={() => setIsOpenDeleteModal(false)}
      >
        <div className="flex flex-col items-center gap-2">
          <h3 className="text-lg font-bold">Delete Item</h3>
          <p>Are you sure you want to delete this item?</p>
          <div className="flex items-center gap-2 mt-8">
            <Button variant="danger" size="sm" onClick={handleDelete}>
              Delete
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setIsOpenDeleteModal(false)}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

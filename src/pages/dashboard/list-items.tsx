import { useState } from "react";
import { ItemCard } from "./item-card";
import { DummyListItems } from "../../dummy-data/list-item.dummy";
import type { ListItemType } from "../../types/list-item.type";
import { Modal } from "../../components/modal/modal";
import { Button } from "../../components/button/button";
import { AddEditListItemForm } from "./form";

export const ListItems = () => {
  const [listItems, setListItems] = useState<ListItemType[]>(DummyListItems);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAdd = (data: { title: string; subtitle: string }) => {
    const newItem = {
      id: Date.now().toString(),
      title: data.title,
      subtitle: data.subtitle,
      createdAt: new Date().toLocaleString(),
    };
    setListItems([...listItems, newItem]);
    setIsAddModalOpen(false);
  };

  return (
    <div className="container mx-auto flex flex-col gap-4 w-full">
      <div className="flex justify-between items-center mt-4 border-b border-gray-200 pb-4">
        <h2 className="text-2xl font-bold">List Items</h2>
        <Button
          variant="primary"
          size="md"
          onClick={() => setIsAddModalOpen(true)}
        >
          Add New
        </Button>
      </div>

      {listItems.length > 0 ? (
        listItems.map((item) => (
          <ItemCard
            key={item.id}
            {...item}
            allItems={listItems}
            setListItems={setListItems}
          />
        ))
      ) : (
        <div className="flex flex-col items-center justify-center h-full">
          <h2 className="text-2xl font-bold">No list items found</h2>
          <p className="text-gray-500">Please add a list item</p>
        </div>
      )}

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)}>
        <AddEditListItemForm
          onSubmit={handleAdd}
          onClose={() => setIsAddModalOpen(false)}
        />
      </Modal>
    </div>
  );
};

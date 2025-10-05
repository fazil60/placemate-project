import React, { useState } from 'react';

// Drag and drop reorderable list component
export default function DragDropList({ 
  items, 
  onReorder, 
  renderItem, 
  keyExtractor,
  className = '' 
}) {
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [dragOverIndex, setDragOverIndex] = useState(null);

  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', ''); // For Firefox
  };

  const handleDragOver = (e, index) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDrop = (e, dropIndex) => {
    e.preventDefault();
    
    if (draggedIndex !== null && draggedIndex !== dropIndex) {
      const newItems = [...items];
      const draggedItem = newItems[draggedIndex];
      
      // Remove dragged item
      newItems.splice(draggedIndex, 1);
      
      // Insert at new position
      const insertIndex = draggedIndex < dropIndex ? dropIndex - 1 : dropIndex;
      newItems.splice(insertIndex, 0, draggedItem);
      
      onReorder(newItems);
    }
    
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  return (
    <div className={className}>
      {items.map((item, index) => {
        const isDragged = draggedIndex === index;
        const isDraggedOver = dragOverIndex === index;
        
        return (
          <div
            key={keyExtractor(item, index)}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            onDrop={(e) => handleDrop(e, index)}
            onDragLeave={handleDragLeave}
            style={{
              opacity: isDragged ? 0.5 : 1,
              transform: isDragged ? 'rotate(2deg)' : 'none',
              borderTop: isDraggedOver && draggedIndex !== index ? '2px solid #2563eb' : 'none',
              transition: 'all 0.2s ease',
              cursor: 'grab'
            }}
            onMouseDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
            onMouseUp={(e) => e.currentTarget.style.cursor = 'grab'}
          >
            {renderItem(item, index, {
              isDragged,
              isDraggedOver,
              dragHandle: (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 20,
                  height: 20,
                  cursor: 'grab',
                  color: '#6b7280',
                  marginRight: 8
                }}>
                  ⋮⋮
                </div>
              )
            })}
          </div>
        );
      })}
    </div>
  );
}
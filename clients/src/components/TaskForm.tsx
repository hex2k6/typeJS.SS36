import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
}

interface TaskFormProps {
  tasks: Task[]; // để check trùng tên
  editingTask: Task | null;
  onAdd: (title: string, priority: "low" | "medium" | "high") => void;
  onUpdate: (task: Task) => void;
  onCancelEdit: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({
  tasks,
  editingTask,
  onAdd,
  onUpdate,
  onCancelEdit,
}) => {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [error, setError] = useState("");

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setPriority(editingTask.priority);
    } else {
      setTitle("");
      setPriority("medium");
    }
  }, [editingTask]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate
    if (!title.trim()) {
      setError("Tên công việc không được để trống");
      return;
    }
    if (
      tasks.some(
        (t) =>
          t.title.toLowerCase() === title.trim().toLowerCase() &&
          t.id !== editingTask?.id
      )
    ) {
      setError("Tên công việc đã tồn tại");
      return;
    }
    if (!priority) {
      setError("Bạn phải chọn độ ưu tiên");
      return;
    }
    setError("");

    if (editingTask) {
      // cập nhật
      onUpdate({
        ...editingTask,
        title: title.trim(),
        priority,
      });
    } else {
      // thêm mới
      onAdd(title.trim(), priority);
    }

    setTitle("");
    setPriority("medium");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 items-center bg-white p-4 rounded-2xl shadow-md"
    >
      <TextField
        label="Tên công việc"
        variant="outlined"
        size="small"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1"
        error={!!error}
        helperText={error}
      />
      <FormControl size="small" className="w-36">
        <InputLabel>Ưu tiên</InputLabel>
        <Select
          value={priority}
          onChange={(e) =>
            setPriority(e.target.value as "low" | "medium" | "high")
          }
          label="Ưu tiên"
        >
          <MenuItem value="low">Thấp</MenuItem>
          <MenuItem value="medium">Trung bình</MenuItem>
          <MenuItem value="high">Cao</MenuItem>
        </Select>
      </FormControl>
      <Button type="submit" variant="contained" color="primary">
        {editingTask ? "Cập nhật" : "Thêm"}
      </Button>
      {editingTask && (
        <Button
          type="button"
          variant="outlined"
          color="secondary"
          onClick={onCancelEdit}
        >
          Hủy
        </Button>
      )}
    </form>
  );
};

export default TaskForm;

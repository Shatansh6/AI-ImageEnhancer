// EnhancedImageApi.js
import React from "react";
import axios from "axios";

const API_KEY = "wxjfnhzb0l45a0x97";
const BASE_URL = "https://techhk.aoscdn.com";

const EnhancedImageApi = async (file) => {
  try {
    const taskId = await uploadImage(file);
    console.log("image uploaded ", taskId);

    const enhancedData = await polling(taskId);
    console.log("enhanced image uploaded", enhancedData);
    return enhancedData; // ✅ fixed (was returning the function itself)
  } catch (error) {
    console.log("Error enhancing image:", error.message);
    throw error;
  }
};

const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image_file", file);

  const { data } = await axios.post(
    `${BASE_URL}/api/tasks/visual/scale`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
        "X-API-KEY": API_KEY,
      },
    }
  );

  if (!data?.data?.task_id) {
    throw new Error("task id not found");
  }
  return data.data.task_id;
};

const fetchEnhancedImage = async (taskId) => {
  const { data } = await axios.get(
    `${BASE_URL}/api/tasks/visual/scale/${taskId}`,
    {
      headers: {
        "X-API-KEY": API_KEY,
      },
    }
  );

  if (!data?.data) {
    throw new Error("enhanced image not found");
  }
  return data.data;
};

const polling = async (taskId, retries = 0) => {
  const result = await fetchEnhancedImage(taskId);

  // ✅ fixed: polling should continue while state != 4
  if (result.state === 4) {
    console.log("processing...");
    if (retries >= 20) {
      throw new Error("Max retries reached");
    }
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return polling(taskId, retries + 1);
  }

  return result;
};

export default EnhancedImageApi;

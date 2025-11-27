import axios from "axios";

export const generateExpoDocsAnswer = async (query) => {
  try {
    const response = await axios.post("http://192.168.1.7:5000/api/rag", {
      question: query,
    });
    return response.data.answer.result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

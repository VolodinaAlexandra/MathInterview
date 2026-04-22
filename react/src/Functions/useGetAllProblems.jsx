import axios from "axios";
import { useEffect, useState } from "react";

export function useGetAllProblems(topicFilter, sourceFilter) {
  const [problems, setAllProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  let queryParams = [];
  if (topicFilter!=null){
    queryParams.push(`topic=${topicFilter}`);
  }
  if (sourceFilter!=null){
    queryParams.push(`source=${sourceFilter}`);
  }
  useEffect(() => {
    async function asyncFunction() {
      try {
        const response = await axios.get("http://localhost:8000/api/problems"+"?" + queryParams.join("&"));
        setAllProblems(response.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    asyncFunction();
  }, []);

  return { problems, loading };
}

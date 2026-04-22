import axios from "axios";
import { useState } from "react";

const PostProblem = () => {
  
    const [problem, setProblem] = useState({
      name:	 '',
      condition: '',
      solution:  '',
      source: 	 '',
      topic: 	 '',
    })

    const createProblem = async () => {
      await axios
      .post("http://localhost:8000/api/problems/", 
      problem,
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        }
      })
      .then((response) => {
        setProblem({      
          name:		'',
          condition:	'',
          solution:	'',
          source:	'',
          topic:	'',
        })
        console.log(response)
        return alert("Problem Created: " + `${JSON.stringify(response.data, null,4)}`);
        })
      .catch((err) => {
        return alert(err);
      });
    }

    const onChangeForm = (e) => {
      if (e.target.name === 'name') {
        setProblem({...problem, name: e.target.value});
      } else if (e.target.name === 'condition') {
        setProblem({...problem, condition: e.target.value});
      } else if (e.target.name === 'solution') {
        setProblem({...problem, solution: e.target.value});
      } else if (e.target.name === 'source') {
        setProblem({...problem, source: e.target.value});
      } else if (e.target.name === 'topic') {
        setProblem({...problem, topic: e.target.value});
      }
  }

    return (
      <div >
          <div>
              <div>
              <h1>Create Problem</h1>
              <form>
                  <div>
                      <div>
                          <label>Name</label>
                          <input 
                            type="text" 
                            value={problem.name}
                            onChange={(e) => onChangeForm(e)} 
                            name="name" 
                            id="name" 
                            placeholder="Name" 
                          />
                      </div>
                      <div>
                          <label>Source</label>
                          <input 
                            type="text" 
                            value={problem.source}
                            onChange={(e) => onChangeForm(e)} 
                            name="source" 
                            id="source" 
                            placeholder="Source" 
                          />
                      </div>
                      <div>
                          <label>Topic</label>
                          <input 
                            type="text" 
                            value={problem.topic}
                            onChange={(e) => onChangeForm(e)} 
                            name="topic" 
                            id="topic" 
                            placeholder="Topic" 
                          />
                      </div>
                      <div>
                          <label>Condition</label>
                          <input 
                            type="text" 
                            value={problem.condition}
                            onChange={(e) => onChangeForm(e)} 
                            name="condition" 
                            id="condition" 
                            placeholder="Condition" 
                          />
                      </div>
                      <div>
                          <label>Solution</label>
                          <input 
                            type="text" 
                            value={problem.solution}
                            onChange={(e) => onChangeForm(e)} 
                            name="solution" 
                            id="solution" 
                            placeholder="Solution" 
                          />
                      </div>
                  </div>
                  <button type="button" onClick= {()=>createProblem()}>Create</button>
              </form>
              </div>
          </div>
      </div>
      );
  };
  
  export default PostProblem;
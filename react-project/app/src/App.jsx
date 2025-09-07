import { useEffect, useState } from "react";
import styled from "styled-components";
import Searchresults from "./components/searchResults/searchResults";

export const BASE_URL = "http://localhost:9000";

const App = () => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // we are using the useEffect infinite loop
  useEffect(() => {
    const fetchFoodData = async () => {

      setLoading(true);

      try {
        const response = await fetch(BASE_URL);
        const jsondata = await response.json();
        setData(jsondata);
        setLoading(false);

      } catch (error) {
        setError("Unable to Fetch Data")
      }
    };

    fetchFoodData();

  }, [])

  console.log(data);
  if(error) return <div>{error}</div>
  if(loading) return <div>Loading...</div>

  return (
    <Container>
      <TopContainer>
        <div className="logo">
          <img src="/logo.svg" alt="logo" />
        </div>

        <div className="search">
          <input
            type="text"
            placeholder="Search Here..." />
        </div>
      </TopContainer>

      <FilterContainer>
        <Button>All</Button>
        <Button>Breakfast</Button>
        <Button>Lunch</Button>
        <Button>Dinner</Button>
      </FilterContainer>

      <Searchresults data={data}/>

    </Container>);
};

export default App;

const Container = styled.div`
   max-width: 1200px;
   margin: 0 auto;
`;
const TopContainer = styled.section`
   max-height: 140px;
   display: flex;
   justify-content: space-between;
   padding: 16px;
   align-items: center;

   .search{
      input{
        background-color: transparent;
        border: 1px solid red;
        border-radius: 5px;
        height: 40px;
        font-size: 16px;
        padding: 0 10px;
        color: white;
    }

   }
`;

const FilterContainer = styled.section`

   display: flex;
   justify-content: center;
   gap: 10px;
   padding-bottom: 40px;
`;

export const Button = styled.button`
    background-color: #ff4343;
    padding: 6px 12px;
    border-radius: 4px;
    border: none;
    cursor: pointer;
`;

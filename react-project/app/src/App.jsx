import { useEffect, useState } from "react";
import styled from "styled-components";
import Searchresults from "./components/searchResults/searchResults";

export const BASE_URL = "http://localhost:9000";

const App = () => {

  const [data, setData] = useState(null);
  // for data searching
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // state for the filtering the food based on the type i.e. lunch, breakfast etc..
  const [selectedBtn, setSelectedBtn] = useState("all");

  // we are using the useEffect infinite loop
  useEffect(() => {
    const fetchFoodData = async () => {

      setLoading(true);

      try {
        const response = await fetch(BASE_URL);
        const jsondata = await response.json();

        setData(jsondata);
        setFilteredData(jsondata);
        setLoading(false);

      } catch (error) {
        setError("Unable to Fetch Data")
      }
    };

    fetchFoodData();

  }, [])

  // to capture the input value we are using the below function
  const searchFood = (e) => {

    const searchValue = e.target.value;

    console.log("value searched is", searchValue);

    if (searchValue === null) {
      setFilteredData(null);
    }

    // To give only the user searched Food from all other avialable items
    const filter = data?.filter((food) =>
      food.name.toLowerCase().includes(searchValue.toLowerCase())
    );

    setFilteredData(filter);
  }

  // function for the filtering food based on its type
  const filterFood = (type) => {

    if(type === "all"){
      setFilteredData(data);
      setSelectedBtn("all");
      return;
    }

    // filtering the data based on the type
    const filter = data?.filter((food) => 
      food.type.toLowerCase().includes(type.toLowerCase())
    );
    setFilteredData(filter);
    setSelectedBtn(type);
  }


  // creating an array of objects with name and type for all the Buttons:
  const filterBtns = [
      {
        name:"All",
        type:"all"
      },

      {
        name:"Breakfast",
        type:"breakfast"
      },

      {
        name:"Lunch",
        type:"lunch"
      },

      {
        name:"Dinner",
        type:"dinner"
      }
  ]


  // console.log(data);
  if (error) return <div>{error}</div>
  if (loading) return <div>Loading...</div>

  return (
    <>
      <Container>
        <TopContainer>
          <div className="logo">
            <img src="/logo.svg" alt="logo" />
          </div>

          <div className="search">
            <input
              onChange={searchFood}
              type="text"
              placeholder="Search Here..." />
          </div>
        </TopContainer>

        {/* <FilterContainer>
          <Button onClick={() => filterFood("all")}>All</Button>
          <Button onClick={() => filterFood("breakfast")}>Breakfast</Button>
          <Button onClick={() => filterFood("lunch")}>Lunch</Button>
          <Button onClick={() => filterFood("dinner")}>Dinner</Button>
        </FilterContainer> */}

        <FilterContainer>
          {
            filterBtns.map((value) => (
              <Button 
                isSelected = {selectedBtn === value.type}
                key={value.name} 
                onClick={() => filterFood(value.type)}>
              {value.name}
              </Button>

          ))}
        </FilterContainer>

      </Container>
      <Searchresults data={filteredData} />
    </>
  );
};

export default App;

export const Container = styled.div`
   max-width: 1200px;
   margin: 0 auto;
`;
const TopContainer = styled.section`
   height: 140px;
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

        &::placeholder{
          color: white;
        }
    }
   }

   @media (0 < width < 600px){
      flex-direction: column;
      height: 120px;
   }

`;

const FilterContainer = styled.section`

   display: flex;
   justify-content: center;
   gap: 10px;
   padding-bottom: 40px;
`;

export const Button = styled.button`
    background: ${({ isSelected }) => (isSelected ? "#f22f2f" : "#ff4343")};
    outline: 1px solid ${({ isSelected }) => (isSelected ? "#ffff" : "#ff4343")};
    color: white;
    padding: 6px 12px;
    border-radius: 4px;
    border: none;
    cursor: pointer;

    &:hover{
      background-color: #f22f2f;
    }
`;

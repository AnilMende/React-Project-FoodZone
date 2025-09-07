import styled from "styled-components";
import { BASE_URL, Button } from "../../App";

const Searchresults = ({data}) => {

    return(
        <FoodCardContainer>
            <FoodCards>

                {data?.map(({name, text, image, price}) => (
                    <FoodCard key={name}>
                        
                        <div className="food_image">
                            <img src={BASE_URL + image} />
                        </div>

                        <div className="food_info">
                            <div className="info">
                                <h3>{name}</h3>
                                <p>{text}</p>
                            </div>
                            <Button>{price.toFixed(2)}</Button>
                        </div>

                    </FoodCard>
                ))}

            </FoodCards>
        </FoodCardContainer>
    )
}

export default Searchresults;

const FoodCardContainer = styled.section`
   height: calc(100vh - 140px);
   background-image: url("/bg.png");
`;

const FoodCards = styled.div``;

const FoodCard = styled.div``;
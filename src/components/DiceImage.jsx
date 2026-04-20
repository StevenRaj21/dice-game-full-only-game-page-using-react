import "../styles/DiceImage.css"

const DiceImage = ({randomNumber}) => {
    return(
        < img src={`src/assets/images/dice-${randomNumber}.png`} alt="Dice Image" />
    )
}

export default DiceImage;


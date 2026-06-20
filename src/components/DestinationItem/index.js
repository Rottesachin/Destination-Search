import './index.css'

const DestinationItem = props => {
  const {itemDetails} = props
  const {name, imgUrl, id} = itemDetails

  return (
    <li className="image-card-container">
      <img src={imgUrl} alt={name} className="image" />
      <p>{name}</p>
    </li>
  )
}
export default DestinationItem

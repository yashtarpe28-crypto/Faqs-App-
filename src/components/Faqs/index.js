// Write your code here.
import FaqItem from '../FaqItem'
import './index.css'

const Faqs = props => {
  const {faqsList} = props
  return (
    <div className="faqs-app">
      <div className="faqs-containers">
        <h1 className="heading">FAQs</h1>
        <ul>
          {faqsList.map(eachFrqsList => (
            <FaqItem key={eachFrqsList.id} faqsList={eachFrqsList} />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Faqs

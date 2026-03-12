// Write your code here.
import {Component} from 'react'
import './index.css'

const PLUS_IMG =
  'https://assets.ccbp.in/frontend/react-js/faqs-plus-icon-img.png'
const MINUS_IMG =
  'https://assets.ccbp.in/frontend/react-js/faqs-minus-icon-img.png'

class FaqItem extends Component {
  state = {isActive: false}

  renderActiveText = () => {
    const {isActive} = this.state
    const {faqsList} = this.props
    const {answerText} = faqsList

    if (isActive) {
      return (
        <div>
          <hr className="line-header" />
          <p className="ans-description">{answerText}</p>
        </div>
      )
    }
    return null
  }

  onToggleButton = () => {
    this.setState(prevStat => ({isActive: !prevStat.isActive}))
  }

  renderActiveImg = () => {
    const {isActive} = this.state
    const isActiveImg = isActive ? MINUS_IMG : PLUS_IMG
    const activeImgAltText = isActive ? 'minus' : 'plus'

    return (
      <button
        type="button"
        className="button-img"
        onClick={this.onToggleButton}
      >
        <img src={isActiveImg} alt={activeImgAltText} className="img" />
      </button>
    )
  }

  render() {
    const {faqsList} = this.props
    const {questionText} = faqsList
    return (
      <li className="list-item-container">
        <div className="faqItem-list-container">
          <div className="flexing-container">
            <h1 className="question-heading">{questionText}</h1>
            {this.renderActiveImg()}
          </div>
          <p>{this.renderActiveText()}</p>
        </div>
      </li>
    )
  }
}
export default FaqItem

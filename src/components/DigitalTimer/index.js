// Write your code here
import {Component} from 'react'
import './index.css'

class DigitalTimer extends Component {
  state = {
    timerLimit: 25,
    timeInSeconds: 25 * 60,
    isRunning: false,
  }

  componentWillUnmount() {
    clearInterval(this.timerId)
  }

  formatTime = value => (value < 10 ? `0${value}` : value)

  onStartPause = () => {
    const {isRunning} = this.state

    if (isRunning) {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    } else {
      this.timerId = setInterval(this.tick, 1000)
      this.setState({isRunning: true})
    }
  }

  tick = () => {
    const {timeInSeconds} = this.state

    if (timeInSeconds === 0) {
      clearInterval(this.timerId)
      this.setState({isRunning: false})
    } else {
      this.setState(prev => ({timeInSeconds: prev.timeInSeconds - 1}))
    }
  }

  onReset = () => {
    clearInterval(this.timerId)
    this.setState({
      timerLimit: 25,
      timeInSeconds: 25 * 60,
      isRunning: false,
    })
  }

  onIncrease = () => {
    const {timerLimit, isRunning} = this.state
    if (!isRunning) {
      this.setState({
        timerLimit: timerLimit + 1,
        timeInSeconds: (timerLimit + 1) * 60,
      })
    }
  }

  onDecrease = () => {
    const {timerLimit, isRunning} = this.state
    if (timerLimit > 1 && !isRunning) {
      this.setState({
        timerLimit: timerLimit - 1,
        timeInSeconds: (timerLimit - 1) * 60,
      })
    }
  }

  render() {
    const {timerLimit, timeInSeconds, isRunning} = this.state

    const minutes = Math.floor(timeInSeconds / 60)
    const seconds = timeInSeconds % 60

    const playPauseImg = isRunning
      ? 'https://assets.ccbp.in/frontend/react-js/pause-icon-img.png'
      : 'https://assets.ccbp.in/frontend/react-js/play-icon-img.png'

    const playPauseAlt = isRunning ? 'pause icon' : 'play icon'
    const statusText = isRunning ? 'Running' : 'Paused'
    const playPauseText = isRunning ? 'Pause' : 'Start'

    return (
      <div className="mainc">
        <h1 className="heading1">Digital Timer</h1>

        <div className="maintimers">
          <div className="timers">
            <div className="whites">
              <h1 className="timecount">
                {this.formatTime(minutes)}:{this.formatTime(seconds)}
              </h1>
              <p className="status">{statusText}</p>
            </div>
          </div>

          <div className="timers2">
            <div className="buttons-row">
              <button type="button" className="btn" onClick={this.onStartPause}>
                <img src={playPauseImg} alt={playPauseAlt} className="icons" />
                <p>{playPauseText}</p>
              </button>

              <button type="button" className="btn" onClick={this.onReset}>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/reset-icon-img.png"
                  alt="reset icon"
                  className="icons"
                />
                <p>Reset</p>
              </button>
            </div>

            <p className="set-timer-text">Set Timer limit</p>

            <div className="adjust-row">
              <button
                type="button"
                className="plusminus"
                onClick={this.onDecrease}
                disabled={isRunning}
              >
                -
              </button>

              <p className="limit-box">{timerLimit}</p>

              <button
                type="button"
                className="plusminus"
                onClick={this.onIncrease}
                disabled={isRunning}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default DigitalTimer

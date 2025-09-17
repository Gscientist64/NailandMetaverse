import React from 'react'

const OptionModal = ({showOption, children}) => {

  //showOption is a conditional css that display and dismiss this modal class
  //it should be written conditionally for the modal class to work
  //children allow you pass other reactNode you want to pass for the modal
  return <div className={`${showOption} options`}>{children}</div>;
}

export default OptionModal
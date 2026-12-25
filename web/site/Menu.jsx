import React from 'react'
import { DropdownMenu } from '@abw/badger-react-ui'

export const menuOptions = [
  { heading: 'Design & UI' },
  { url: '/badger-css/',          text: 'Badger CSS' },
  { url: '/badger-color/',        text: 'Badger Color' },
  { heading: 'Javascript - Front End' },
  { url: '/badger-react-ui/',     text: 'Badger React UI' },
  { url: '/badger-form/',         text: 'Badger Form' },
  { url: '/badger-icon/',         text: 'Badger Icon' },
  { url: '/badger-website/',      text: 'Badger Website' },
  { heading: 'Javascript - Back End' },
  { url: '/badger-js/',           text: 'Badger JS' },
  { url: '/badger-database-js/',  text: 'Badger Database' },
  { url: '/badger-filesystem-js/', text: 'Badger Filesystem' },
  { heading: 'Javascript - Isomorphic' },
  { url: '/badger-utils/',        text: 'Badger Utils' },
  { url: '/badger-timestamp/',    text: 'Badger Timestamp' },
  { url: '/badger-maths/',        text: 'Badger Maths' },
  { url: '/badger-codecs-js/',    text: 'Badger Codecs' },
  { heading: 'Javascript - Other' },
  { url: '/react-model/',         text: 'React Model' },
  { url: '/react-context/',       text: 'React Context' },
  { url: '/react-night-and-day/', text: 'React Night and Day' },
  { url: '/react-one-louder/',    text: 'React One Louder' },
  { url: 'https://github.com/abw/react-sometimes/', text: 'React Sometimes' },
  { heading: 'Perl' },
  { url: 'https://perl.badgerpower.com/',           text: 'Badgerpower Web Site' },
  { url: 'https://github.com/abw/badger/',          text: 'Badger Repository' },
  { url: 'https://github.com/abw/badger-database/', text: 'Badger::Database Repository' },
  { heading: 'Professional Work' },
  { url: 'https://completelyretail.co.uk/', text: 'Completely Retail' },
  { url: 'https://lensesforhire.co.uk/',    text: 'Lenses For Hire' },
  { url: 'https://wardray-premise.com/',    text: 'Wardray Premise' },
  { heading: 'Other Sites' },
  { url: '/spinal-tapsum/', text: 'Spinal Tapsum' },
  { url: 'https://tt2.org/', text: 'Perl Template Toolkit' },
  { url: 'https://wardley.org/', text: 'Personal web site' },
  { url: 'https://wordley.wardley.org/', text: 'Wordley word search' },
]

const Menu = () => {
  const onSelect = option => window.open(option.url, '_blank')

  return (
    <DropdownMenu
      text='Menu'
      iconLeft="angle-right"
      iconLeftRotate={90}
      options={menuOptions}
      onSelect={onSelect}
      optionClass="item no-hover indent-1"
      triggerClass="trigger no-focus"
      openOnHover right
    />
  )
}

export default Menu
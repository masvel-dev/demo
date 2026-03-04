document.addEventListener('DOMContentLoaded', () => {
  loader()
  hamburgerNav()
  headerStyles()
  sliders()
  accordion()
  tarifs()
  contact()
  animatedLine()
  contentBlocks()
  anchor()
  initCounter()
  demo()
})

function loader() {
  const loader = document.querySelector('#loader')
  loader ? setTimeout(() => loader.classList.add('loaded'), 200) : ''
}

function anchor() {
  const anchorLinks = document.querySelectorAll('.anchor')
  if (anchorLinks.length) {
    anchorLinks.forEach(link => {
      link.addEventListener('click', e => {
        e.preventDefault()
        const href = link.getAttribute('href')
        const offsetTop = document.querySelector(href).offsetTop
        scroll({
          top: offsetTop,
          behavior: 'smooth'
        })
      })
    })
  }
}

function hamburgerNav() {
  const header = document.querySelector('header')

  if (header) {
    const hamburger = header.querySelector('.hamburger')
    const nav = header.querySelector('.nav')
    const backdrop = header.querySelector('.backdrop')

    if (hamburger && nav) {
      const closeNavBtn = nav.querySelector('.close-nav')
      const navLinks = nav.querySelectorAll('a')

      const openNav = () => {
        nav.classList.add('visible')
        backdrop.classList.add('visible')
      }
      const closeNav = () => {
        nav.classList.remove('visible')
        backdrop.classList.remove('visible')
      }

      hamburger.addEventListener('click', () => openNav())

      closeNavBtn.addEventListener('click', () => closeNav())
      backdrop.addEventListener('click', () => closeNav())
      navLinks.forEach(link => link.addEventListener('click', () => closeNav()))
      document.addEventListener('keydown', e => e.key === 'Escape' || e.key === 'Esc' ? closeNav() : '')

      const addTransition = () => {
        const transitionElements = [nav, backdrop]
        transitionElements.forEach(el => window.innerWidth < 992 
          ? el.style.setProperty('--transition-duration', '.3s') 
          : el.style.removeProperty('--transition-duration'))
      }

      addTransition()
      window.addEventListener('resize', () => addTransition())
    }
  }
}

function tarifs() {
  const section = document.querySelector('#tarifs')
  if (!section) return

  const context = section.querySelector('.context')
  const dataInfo = context.getAttribute('data-info')
  const infoArray = JSON.parse(dataInfo)
  const contextItems = context.querySelectorAll('.price-item')
  let html = ''

  contextItems.forEach((item, index) => {
    html += `
      <div class="item${index === 1 ? ' popular' : ''}">
        <div class="text-wrap">
          <h5>${item.querySelector('.price-item__name').textContent}</h5>
          <div class="price">
            <span>${item.querySelector('.price-item__price').textContent}</span>
          </div>
          <p>${infoArray['textMonth']}</p>
          <ul>${item.querySelector('.price-item__description').innerHTML}</ul>
        </div>
        <div class="btn-wrap">
          <a class="button${index !== 1 ? ' style-3' : ''}" href="${item.querySelector('a').getAttribute('href')}">${infoArray['textButton']}</a>
        </div>
      </div>
    `
  })

  context.innerHTML = html

  const items = context.querySelectorAll('.item')
  items.forEach(item => {
    const button = item.querySelector('.button.style-3')
    if (!button) return

    item.addEventListener('mouseenter', () => button.classList.remove('style-3'))
    item.addEventListener('mouseleave', () => button.classList.add('style-3'))
  })
}

function contact() {
  const section = document.querySelector('#contact')
  if (!section) return

  const context = section.querySelector('.context')
  const form = context.querySelector('form')
  const dataInfo = context.getAttribute('data-info')
  const infoArray = JSON.parse(dataInfo)
  const contextItems = form.querySelectorAll('.new-validate__line')

  contextItems.forEach(item => {
    const label = item.querySelector('label')
    const input = item.querySelector('input, textarea')
    const button = item.querySelector('button')

    label ? label.remove() : ''

    if (item.classList.contains('new-validate__btn') && button) {
      const icon = document.createElement('i')
      icon.className = 'icon-group-8631'

      button.className = 'button'
      button.innerText = infoArray.textButton
      button.prepend(icon)
    } else {
      input.placeholder = input.name
    }
  })
}

function sliders() {
  const homeSlider = document.querySelector('#homeSlider')
  const ebooksSlider = document.querySelector('#ebooksSlider')
  const testimonialsSlider = document.querySelector('#testimonialsSlider')

  if (homeSlider) {
    const swiper = new Swiper('#homeSlider', {
      loop: true,
      effect: "fade",
      speed: 1000,
      allowTouchMove: false,
      autoplay: {
        delay: 5000,
        disableOnInteraction: false,
      },
      navigation: {
        prevEl: ".swiper-button-prev",
        nextEl: ".swiper-button-next",
      },
    })
  }

  if (ebooksSlider) {
    const wrapper = ebooksSlider.querySelector('.swiper-wrapper')
    const slides = wrapper.querySelectorAll('.swiper-slide')
    const clonedSlides = []

    slides.forEach(slide => clonedSlides.push(slide.cloneNode(true)))
    clonedSlides.forEach(clonedSlide => wrapper.appendChild(clonedSlide))

    const swiper = new Swiper('#ebooksSlider', {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 25,
      speed: 800,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        992: {
          slidesPerView: 5,
        },
        768: {
          slidesPerView: 4,
        },
        576: {
          slidesPerView: 3,
        },
      },
    })
  }

  if (testimonialsSlider) {
    const wrapper = testimonialsSlider.querySelector('.swiper-wrapper')
    const slides = wrapper.querySelectorAll('.swiper-slide')
    const clonedSlides = []

    slides.forEach(slide => clonedSlides.push(slide.cloneNode(true)))
    clonedSlides.forEach(clonedSlide => wrapper.appendChild(clonedSlide))

    const swiper = new Swiper('#testimonialsSlider', {
      loop: true,
      slidesPerView: 1,
      spaceBetween: 25,
      speed: 800,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        992: {
          centeredSlides: false,
          slidesPerView: 2,
        },
      },
    })
  }
}

function accordion() {
  const accordionContainers = document.querySelectorAll('.accordion-container')

  if (accordionContainers.length) {
    accordionContainers.forEach(container => {
      const accordions = container.querySelectorAll('.accordion')

      accordions.forEach((item, index) => {
        const title = item.querySelector('.accordion-title')
        const desc = item.querySelector('.accordion-description')
  
        const setDescHeight = () => {
          const descHeight = desc.querySelector('.accordion-content').scrollHeight
          desc.style.height = descHeight + 'px'
        }
  
        title.addEventListener('click', () => {
          if (item.classList.contains('active')) {
            item.classList.remove('active')
            desc.style.height = '0'
          } else {
            accordions.forEach(allAccordions => {
              const allDesc = allAccordions.querySelector('.accordion-description')
              allAccordions.classList.remove('active')
              allDesc.style.height = '0'
            })
  
            item.classList.add('active')
            setDescHeight()
          }
        })
  
        window.addEventListener('resize', () => item.classList.contains('active') ? setDescHeight() : '')
  
        if (index === Number(container.hasAttribute('data-active-id') ? container.getAttribute('data-active-id') : 0)) {
          item.classList.add('active')
          setDescHeight()
        }
      })
    })
  }
}

// function scrolledHeader(header) {
//   window.scrollY > 0 ? header.classList.add('scrolled') : header.classList.remove('scrolled')
// }

function headerStyles() {
  const header = document.querySelector('header')
  if (!header) return

  const headerButtons = header.querySelectorAll('.button, [data-button]')
  if (!headerButtons.length) return

  headerButtons.forEach(button => {
    const toggleButtonClass = () => {
      if (window.innerWidth < 992) {
        if (button.classList.contains('button')) {
          button.classList.remove('button')
          button.setAttribute('data-button', '')
        }
      } else {
        if (button.hasAttribute('data-button')) {
          button.classList.add('button')
          button.removeAttribute('data-button')
        }
      }
    }

    toggleButtonClass()
    window.addEventListener('resize', toggleButtonClass)
  })

  // scrolledHeader(header)
  // window.addEventListener('scroll', () => scrolledHeader(header))
}

function animatedLine() {
  const lineSections = document.querySelectorAll('.line')

  if (lineSections.length) {
    lineSections.forEach(section => {
      const isReversed = section.classList.contains('reversed')
      const lineWrap = section.querySelector('.content')
      const line = lineWrap.querySelector('.context')
      const clonesCount = 3
      let lineWidth = 0

      for (let i = 0; i < clonesCount; i++) {
        const clone = line.cloneNode(true)
        isReversed ? lineWrap.prepend(clone) : lineWrap.append(clone)
      }

      function getLineWidth() {
        lineWidth = line.offsetWidth
        section.style.setProperty('--line-width', lineWidth + 'px')
      }

      getLineWidth()
      window.addEventListener('resize', getLineWidth)

      const allLines = lineWrap.querySelectorAll('.context')
      allLines.forEach(item => item.style.animation = `slide-line 20s linear infinite ${isReversed ? 'reverse' : 'normal'}`)
    })
  }
}

function contentBlocks() {
  class SectionSingle extends HTMLElement {
    connectedCallback() {
      const id = this.getAttribute('id') || ''
      const bg = this.getAttribute('data-bg') || ''
      const theme = this.getAttribute('data-theme') || 'light'
      const image = this.getAttribute('data-image') || ''
      const imgPos = this.getAttribute('data-img-pos') || ''
      const reverse = this.getAttribute('data-reverse') === 'true'
      const btnText = this.getAttribute('data-btn-text') || ''
      const btnStyle = this.getAttribute('data-btn-style') || ''
      const btnLink = this.getAttribute('data-btn-link') || '#'

      const pt = this.getAttribute('data-pt')
      const pb = this.getAttribute('data-pb')
      const ptClass = pt ? `pt-${pt}` : ''
      const pbClass = pb ? `pb-${pb}` : ''

      const innerContent = this.innerHTML.trim()

      const section = document.createElement('section')
      section.className = `section-single ${theme}${reverse ? ' reverse' : ''} ${ptClass} ${pbClass}`.trim()
      if (id) section.id = id
      if (bg) section.style.backgroundColor = bg

      section.innerHTML = `
        <div class="container">
          <div class="content d-flex columns-2 align-center">
            <div class="item item-text">
              <div class="text-wrap">
                ${innerContent}
              </div>
              ${btnText ? `
                <div class="btn-wrap">
                  <a href="${btnLink}" class="button anchor${btnStyle ? ' ' + btnStyle : ''}">${btnText}</a>
                </div>
              ` : ''}
            </div>
            <div class="item item-img">
              <div class="bg-image" style="background-image: url('${image}');${imgPos ? ` background-position: ${imgPos};` : ''}"></div>
            </div>
          </div>
        </div>
      `

      this.replaceWith(section)
    }
  }

  if (!customElements.get('section-single')) customElements.define('section-single', SectionSingle)

  class SectionMultiple extends HTMLElement {
    connectedCallback() {
      const id = this.getAttribute('id') || ''
      const sectionNumber = this.getAttribute('data-section') || '0'
      const bg = this.getAttribute('data-bg') || ''
      const theme = this.getAttribute('data-theme') || 'light'
      const columns = this.getAttribute('data-columns')
      const gap = this.getAttribute('data-gap') || '0'
      const typeAttr = this.getAttribute('data-type')
      const type = typeAttr ? typeAttr.toLowerCase() : ''
      const dataItems = this.getAttribute('data-items')
      const items = dataItems ? JSON.parse(dataItems) : []
      const isSlide = this.getAttribute('data-slide') === 'true'
      
      const pt = this.getAttribute('data-pt')
      const pb = this.getAttribute('data-pb')
      const ptClass = pt ? `pt-${pt}` : ''
      const pbClass = pb ? `pb-${pb}` : ''

      const h6 = this.getAttribute('data-subtitle') || ''
      const h2 = this.getAttribute('data-title') || ''
      const p = this.getAttribute('data-description') || ''
      const hasTextBlock = h6 || h2 || p

      const calcColumns = columns ? columns : (items.length ? items.length : 3)

      const itemWrapper = (innerHtml, isSlideFlag = false) => {
        return `<div class="item${isSlideFlag ? ' swiper-slide' : ''}">${innerHtml}</div>`
      }

      const renderInner = (item) => {
        const title = item.title || ''
        const description = item.description || ''
      
        const textWrap = `
          <div class="text-wrap">
            ${title ? `<h4>${title}</h4>` : ''}
            ${description ? `<p>${description}</p>` : ''}
          </div>
        `
      
        let visualPart = ''
        if (type === 'icon') {
          const icon = item.icon || ''
          visualPart = `<div class="icon-wrap"><i class="${icon}"></i></div>`
        } else if (type === 'img') {
          const img = item.img || item.image || ''
          visualPart = `<div class="img-wrap"><img src="${img}" alt="${title || ''}" /></div>`
        } else if (type === 'bg') {
          const img = item.img || item.image || ''
          const pos = item.pos || ''
          visualPart = `<div class="bg-image" style="background-image: url('${img}');${pos ? ` background-position: ${pos};` : ''}"></div>`
        }
      
        return `${visualPart}${textWrap}`
      }

      const itemsHtml = items.map(it => itemWrapper(renderInner(it), isSlide)).join('')

      const section = document.createElement('section')
      section.className = `section-multiple section-${sectionNumber} ${theme} ${ptClass} ${pbClass}`.trim()
      if (id) section.id = id
      if (bg) section.style.backgroundColor = bg

      section.innerHTML = `
        <div class="container">
          <div class="content">
            ${hasTextBlock ? `
              <div class="d-flex justify-center mb-50">
                <div class="text-wrap text-center mw-930">
                  ${h6 ? `<h6>${h6}</h6>` : ''}
                  ${h2 ? `<h2>${h2}</h2>` : ''}
                  ${p ? `<p>${p}</p>` : ''}
                </div>
              </div>
            ` : ''}
            <div class="context d-grid columns-${calcColumns} justify-center gap-${gap}">
              ${itemsHtml}
            </div>
          </div>
        </div>
      `

      this.replaceWith(section)
    }
  }

  if (!customElements.get('section-multiple')) customElements.define('section-multiple', SectionMultiple)
}

function initCounter() {
  const counters = document.querySelectorAll('.counter span')
  if (!counters.length) return

  const observer = createObserver()

  counters.forEach(counter => observer.observe(counter))
}

function createObserver() {
  return new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return

      animateCounter(entry.target)
      observer.unobserve(entry.target)
    })
  }, { threshold: 0.5 })
}

function animateCounter(el, duration = 1500) {
  const text = el.textContent.trim()
  const match = text.match(/^(\d+(?:\.\d+)?)(.*)$/)
  if (!match) return

  const target = parseFloat(match[1])
  const suffix = match[2] || ''
  const startTime = performance.now()

  function update(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1)
    const value = Math.floor(progress * target)

    el.textContent = value + suffix
    progress < 1 ? requestAnimationFrame(update) : el.textContent = target + suffix
  }

  requestAnimationFrame(update)
}

function demo() {
  const DEMO_MESSAGE = 'This is a demo adaptation of a commercial project.'

  const demoButton = document.createElement('div')
  demoButton.id = 'demoToggle'
  demoButton.innerHTML = '<i class="fa fa-cog"></i>'
  document.body.appendChild(demoButton)

  function showDemoNotice(e) {
    e.preventDefault()
    alert(DEMO_MESSAGE)
  }

  demoButton.addEventListener('click', showDemoNotice)
  document.querySelectorAll('a[href="#"]').forEach(link => link.addEventListener('click', showDemoNotice))
  document.querySelectorAll('form button[type="submit"]').forEach(btn => btn.addEventListener('click', showDemoNotice))
}
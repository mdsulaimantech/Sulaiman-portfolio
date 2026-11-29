import Container from '../common/Container'
import Flex from '../common/Flex'
import ThemeToggle from '../common/ThemeToggle'

const Header = () => {
  return (
      <div className={`bg-amber-500 py-12`}>
          <Container>
              <Flex className="items-center justify-between">
                  <h1 className="text-[#111827]">Sulaiman</h1>
                  <ThemeToggle />
              </Flex>
          </Container>
    </div>
  )
}

export default Header
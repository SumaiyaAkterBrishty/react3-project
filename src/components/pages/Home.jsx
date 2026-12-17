import { Link } from "react-router-dom"
import Button from "../Button"
import Contact from "./Contact"
import Container from "../Container"

function Home() {
  return (
    <Container>
      <div className="flex items-center gap-10 px-10 py-10">
        <h1 className="text-2xl font-bold">
          Home Page
        </h1>

        <Link to="/about">
          <Button className="bg-red-600">
            About
          </Button>
        </Link>

        <Link to="/contact">
          <Button className="bg-sky-700">
            Contact
          </Button>
        </Link>

      </div>
    </Container>
  )
}

export default Home
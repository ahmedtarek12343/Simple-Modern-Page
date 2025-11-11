import TextType from "../components/TextType";
import { Button } from "../components/ui/button";
const HomePage = () => {
  return (
    <div className="text-center space-y-7">
      <TextType
        text={["Text typing effect", "for your websites", "Happy coding!"]}
        typingSpeed={75}
        pauseDuration={1500}
        showCursor={true}
        cursorCharacter="|"
      />
      <p className="text-sm lg:text-lg w-full">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Perferendis
        necessitatibus sint mollitia molestiae inventore soluta, eos quas, ipsa
        pariatur reprehenderit, recusandae velit esse placeat! Natus iure
        cupiditate odio labore libero?asdasssssssssssssd
      </p>
      <div className="flex gap-5 justify-center">
        <Button size={"lg"}>Get Started</Button>
        <Button size={"lg"} variant="outline">
          Learn More
        </Button>
      </div>
    </div>
  );
};

export default HomePage;

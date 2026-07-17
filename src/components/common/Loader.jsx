import Placeholder from "react-bootstrap/Placeholder";
import Card from "react-bootstrap/Card";

const Loader = () => {
  return (
    <div className="grid grid-cols-4 gap-4">
      {[...Array(8)].map((_, index) => (
        <Card key={index}>
          <Placeholder
            as={Card.Img}
            animation="glow"
            style={{ height: "220px" }}
          />

          <Card.Body>
            <Placeholder animation="glow">
              <Placeholder xs={8} />
            </Placeholder>

            <Placeholder animation="glow">
              <Placeholder xs={5} />
            </Placeholder>

            <Placeholder.Button
              variant="primary"
              xs={12}
            />
          </Card.Body>
        </Card>
      ))}
    </div>
  );
};

export default Loader;
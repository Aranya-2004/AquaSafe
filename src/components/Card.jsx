import { Card, Button } from 'react-bootstrap';

const Card = ({ title, text, footer }) => (
  <Card style={{ width: '18rem' }} className="mb-3">
    <Card.Body>
      <Card.Title>{title}</Card.Title>
      <Card.Text>{text}</Card.Text>
      {footer && <Button variant="primary">{footer}</Button>}
    </Card.Body>
  </Card>
);

export default Card;

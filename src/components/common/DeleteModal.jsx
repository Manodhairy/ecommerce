import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";

const DeleteModal = ({ show, handleClose, handleDelete }) => {
  return (
    <Modal show={show} onHide={handleClose} centered>

      <Modal.Header closeButton>
        <Modal.Title>Remove Product</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        Are you sure you want to remove this product?
      </Modal.Body>

      <Modal.Footer>

        <Button
          variant="secondary"
          onClick={handleClose}
        >
          Cancel
        </Button>

        <Button
          variant="danger"
          onClick={handleDelete}
        >
          Remove
        </Button>

      </Modal.Footer>

    </Modal>
  );
};

export default DeleteModal;
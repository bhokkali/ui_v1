import React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';

export default class ConfirmDialog extends React.Component {
  state = {
    open: false,
  };

  componentWillReceiveProps(nextProps) {
    this.setState({ open: nextProps.dialogOpenStatus });
  }

  handleClose = () => {
    this.setState({ open: false });
  };

  render() {
    const { dialogTitle, dialogContent, cancelBtnText, cancelBtnCB, confirmBtnText, confirmBtnCB } = this.props
    return (
      <div>
        <Dialog
          open={this.state.open}
          onClose={this.handleClose}
          aria-labelledby="form-dialog-title"
        >
          <DialogTitle id="form-dialog-title">{dialogTitle}</DialogTitle>
          <DialogContent>
            { dialogContent }
          </DialogContent>
          <DialogActions>
            <Button onClick={confirmBtnCB} color="primary">
              {confirmBtnText}
            </Button>
            <Button onClick={cancelBtnCB} color="primary">
              {cancelBtnText}
            </Button>
          </DialogActions>
        </Dialog>
      </div>
    );
  }
}
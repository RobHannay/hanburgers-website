import { useRef } from 'react'
import { Button, DialogTrigger, Modal, Dialog, Heading } from 'react-aria-components'
import './IframeForm.css'

const IframeForm = () => {
  const iframeRef = useRef(null)

  return (
    <div className="iframe-form-container">
      <div className="iframe-demo">
        <Heading className="iframe-title">🖼️ Iframe Order Form Demo</Heading>
        <p>This demonstrates how the order form can be embedded as an iframe in any website.</p>
        
        <DialogTrigger>
          <Button className="show-iframe-btn">
            Open Iframe Form
          </Button>
          <Modal isDismissable>
            <Dialog>
              {({ close }) => (
                <div className="iframe-modal-content">
                  <Button className="close-iframe" onPress={close}>
                    ×
                  </Button>
                  <iframe
                    ref={iframeRef}
                    title="Hanburgers Order Form"
                    className="order-iframe"
                    src="https://hanburgers.hannay.dev/order-form"
                    frameBorder="0"
                  />
                </div>
              )}
            </Dialog>
          </Modal>
        </DialogTrigger>
      </div>
      
      <div className="iframe-info">
        <h4>📋 How to Embed</h4>
        <p>Copy this iframe code to embed the order form on your website:</p>
        <code className="iframe-code">
          {`<iframe 
  src="https://hanburgers.hannay.dev/order-form" 
  width="100%" 
  height="600" 
  frameborder="0">
</iframe>`}
        </code>
      </div>
    </div>
  )
}

export default IframeForm
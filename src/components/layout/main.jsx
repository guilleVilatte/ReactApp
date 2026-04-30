import { Outlet, useNavigation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { toast, Bounce } from "react-toastify";

import { HeaderProvider } from "../../store/HeaderContext";
import Header from "./header";
import Modal from "../ui/Modal";
import Cart from "../cart/Cart";
import { modalActions } from "../../store/modalSlice";
import Footer from "./footer";
import ItemDetails from "../shop/ItemDetails";
import ScrollToTop from "../scrollToTop";
import Loader from "../common/loader";
import FormConfirmShopping from "../checkout/FormConfirmShopping";
import Toastify from "../common/toastify";
import { toastifyActions } from "../../store/toastifySlice";

const Main = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.modal.isOpen);
  const cartModal = useSelector(state => state.modal.cartModal);
  const detailModal = useSelector(state => state.modal.detailModal);
  const formModal = useSelector(state => state.modal.formModal);
  const toastEvent = useSelector((state) => state.toastify.toastEvent);

  const onClose = () => {
    dispatch(modalActions.closeModalHandler());
  };
  const navigation = useNavigation();

  useEffect(() => {
    if (!toastEvent) {
      return;
    }

    if (toastEvent === "addItemToCart") {
      toast.success("Añadido al carrito", {
        position: "top-right",
        autoClose: 1200,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        toastId: `add-${Date.now()}`,
      });
    } else if (toastEvent === "orderSend") {
      toast.success("Su pedido fue exitosamente realizado!", {
        position: "top-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
        toastId: `order-${Date.now()}`,
      });
    } else if (toastEvent === "orderSendError") {
      toast.error("No se pudo enviar el pedido. Intente nuevamente.", {
        position: "top-right",
        autoClose: 2500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
        transition: Bounce,
        toastId: `order-error-${Date.now()}`,
      });
    }

    dispatch(toastifyActions.clearToastEvent());
  }, [dispatch, toastEvent]);

  return (
    <div>
      <ScrollToTop />
      <HeaderProvider>
        <div className="h-24">
        <Header />
        </div>
        {navigation.state === "loading" && <div className="grid place-items-center"><Loader /></div>}
        <Toastify />
        <Modal isOpen={isOpen} onClose={onClose}>
          {cartModal && <Cart />}
          {detailModal && <ItemDetails />}
          {formModal && <FormConfirmShopping />}
        </Modal>
        <div>
          <main>
            <Outlet />
          </main>
        </div>
        <Footer />
      </HeaderProvider>
    </div>
  );
};

export default Main;

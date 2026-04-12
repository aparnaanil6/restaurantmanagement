import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Elements, PaymentElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { router } from '@inertiajs/react';

function CheckoutFormContent({ data, total, processing_card, setProcessingCard, cardError, setCardError }: any) {
    const stripe = useStripe();
    const elements = useElements();

    const handleSubmit = async (e: any) => {
        e.preventDefault();
        
        if (!data.email || !data.email.includes('@')) {
            setCardError('Email address is required to send your payment receipt.');
            return;
        }

        if (!stripe || !elements) return;

        setProcessingCard(true);
        setCardError('');

        // Stripe handles 3D secure automatically with Next Action if needed
        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            redirect: 'if_required'
        });

        if (error) {
            setCardError(error.message || 'Payment failed');
            setProcessingCard(false);
        } else if (paymentIntent && paymentIntent.status === 'succeeded') {
            router.post(route('order.store'), {
                ...data,
                stripe_payment_id: paymentIntent.id
            }, {
                onSuccess: () => {
                    localStorage.removeItem('toddy_cart');
                    window.dispatchEvent(new Event('cart-updated'));
                }
            });
        } else {
             setCardError('Payment status unknown. Please try again.');
             setProcessingCard(false);
        }
    };

    const ctaContainer = document.getElementById('checkout-cta-container');

    return (
        <div className="space-y-6">
            <div className="bg-surface-container-low border-2 border-surface-container rounded-xl p-4 transition-all mt-6">
                <PaymentElement />
            </div>
            {cardError && <p className="text-xs text-error">{cardError}</p>}
            
            {ctaContainer && createPortal(
                <>
                    <button type="button" onClick={handleSubmit} disabled={processing_card || !stripe} className="w-full bg-gradient-to-br from-[#ffd709] to-[#6c5a00] text-on-primary-fixed font-headline font-extrabold text-lg py-5 rounded-full shadow-lg shadow-primary/20 active:scale-95 transition-transform disabled:opacity-50">
                        {processing_card ? 'Processing...' : `Pay $${total.toFixed(2)} & Place Order`}
                    </button>
                    <p className="text-center text-xs text-on-surface-variant uppercase tracking-widest font-semibold mt-4">
                        Secured dynamically by Stripe
                    </p>
                </>, ctaContainer
            )}
        </div>
    );
}

export default function StripePaymentWrapper({ clientSecret, stripePromise, data, total }: any) {
    const [processing_card, setProcessingCard] = useState(false);
    const [cardError, setCardError] = useState('');

    return (
        <Elements stripe={stripePromise} options={{ clientSecret }}>
            <CheckoutFormContent 
                data={data} 
                total={total} 
                processing_card={processing_card} 
                setProcessingCard={setProcessingCard} 
                cardError={cardError} 
                setCardError={setCardError} 
            />
        </Elements>
    );
}

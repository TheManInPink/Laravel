<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Newsletter;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class NewsletterController extends Controller
{
    /**
     * Subscribe to newsletter.
     */
    public function subscribe(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|max:255',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        $email = $request->input('email');

        // Vérifier si l'email existe déjà
        $existing = Newsletter::where('email', $email)->first();

        if ($existing) {
            if ($existing->is_active) {
                return back()->with('newsletter_message', 'Vous êtes déjà abonné à notre newsletter.');
            } else {
                // Réactiver l'abonnement
                $existing->update([
                    'is_active' => true,
                    'subscribed_at' => now(),
                    'unsubscribed_at' => null,
                ]);
                
                return back()->with('newsletter_success', 'Votre abonnement a été réactivé avec succès.');
            }
        }

        // Créer un nouvel abonnement
        Newsletter::create([
            'email' => $email,
            'is_active' => true,
            'subscribed_at' => now(),
        ]);

        return back()->with('newsletter_success', 'Vous avez été abonné à notre newsletter avec succès.');
    }

    /**
     * Unsubscribe from newsletter.
     */
    public function unsubscribe(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'email' => 'required|email|max:255',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        $email = $request->input('email');

        $newsletter = Newsletter::where('email', $email)->first();

        if ($newsletter && $newsletter->is_active) {
            $newsletter->update([
                'is_active' => false,
                'unsubscribed_at' => now(),
            ]);

            return back()->with('newsletter_success', 'Vous avez été désabonné de notre newsletter.');
        }

        return back()->with('newsletter_message', 'Cette adresse email n\'est pas abonnée à notre newsletter.');
    }
}

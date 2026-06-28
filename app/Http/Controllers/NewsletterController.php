<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;

class NewsletterController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'email' => 'required|email|max:255',
        ]);

        // TODO: enregistrer l'email en base ou l'envoyer à un service (Mailchimp, etc.)

        return back()->with('newsletter_success', 'Merci ! Votre code −10 % arrive dans votre boîte mail.');
    }
}

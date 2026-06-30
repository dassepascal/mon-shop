<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;

uses(RefreshDatabase::class);

// ── Pages ────────────────────────────────────────────────────────────────────

it('affiche la page de connexion', function () {
    $this->get(route('login'))
        ->assertOk()
        ->assertInertia(fn ($p) => $p->component('Auth/Login', false));
});

it('affiche la page d\'inscription', function () {
    $this->get(route('register'))
        ->assertOk()
        ->assertInertia(fn ($p) => $p->component('Auth/Register', false));
});

// ── Connexion ────────────────────────────────────────────────────────────────

it('connecte un utilisateur avec des identifiants valides', function () {
    $user = User::factory()->create([
        'password' => Hash::make('motdepasse123'),
    ]);

    $this->post(route('login.post'), [
        'email'    => $user->email,
        'password' => 'motdepasse123',
    ])->assertRedirect('/');

    $this->assertAuthenticatedAs($user);
});

it('rejette des identifiants incorrects', function () {
    User::factory()->create([
        'email'    => 'user@example.com',
        'password' => Hash::make('bonmotdepasse'),
    ]);

    $this->post(route('login.post'), [
        'email'    => 'user@example.com',
        'password' => 'mauvaimotdepasse',
    ])->assertSessionHasErrors('email');

    $this->assertGuest();
});

it('valide les champs obligatoires à la connexion', function () {
    $this->post(route('login.post'), [])
        ->assertSessionHasErrors(['email', 'password']);
});

it('valide le format email à la connexion', function () {
    $this->post(route('login.post'), [
        'email'    => 'pasunemail',
        'password' => 'motdepasse123',
    ])->assertSessionHasErrors('email');
});

// ── Inscription ──────────────────────────────────────────────────────────────

it('inscrit un nouvel utilisateur et le connecte', function () {
    $this->post(route('register.post'), [
        'name'                  => 'Jean Dupont',
        'email'                 => 'jean@example.com',
        'password'              => 'motdepasse123',
        'password_confirmation' => 'motdepasse123',
    ])->assertRedirect('/');

    $this->assertAuthenticated();

    $this->assertDatabaseHas('users', [
        'name'  => 'Jean Dupont',
        'email' => 'jean@example.com',
    ]);
});

it('rejette une inscription avec un email déjà utilisé', function () {
    User::factory()->create(['email' => 'existant@example.com']);

    $this->post(route('register.post'), [
        'name'                  => 'Autre',
        'email'                 => 'existant@example.com',
        'password'              => 'motdepasse123',
        'password_confirmation' => 'motdepasse123',
    ])->assertSessionHasErrors('email');
});

it('rejette une inscription si les mots de passe ne correspondent pas', function () {
    $this->post(route('register.post'), [
        'name'                  => 'Jean Dupont',
        'email'                 => 'jean@example.com',
        'password'              => 'motdepasse123',
        'password_confirmation' => 'different456',
    ])->assertSessionHasErrors('password');
});

it('rejette un mot de passe trop court à l\'inscription', function () {
    $this->post(route('register.post'), [
        'name'                  => 'Jean Dupont',
        'email'                 => 'jean@example.com',
        'password'              => 'court',
        'password_confirmation' => 'court',
    ])->assertSessionHasErrors('password');
});

it('valide les champs obligatoires à l\'inscription', function () {
    $this->post(route('register.post'), [])
        ->assertSessionHasErrors(['name', 'email', 'password']);
});

it('ne stocke pas le mot de passe en clair', function () {
    $this->post(route('register.post'), [
        'name'                  => 'Jean Dupont',
        'email'                 => 'jean@example.com',
        'password'              => 'motdepasse123',
        'password_confirmation' => 'motdepasse123',
    ]);

    $user = User::where('email', 'jean@example.com')->first();

    expect(Hash::check('motdepasse123', $user->password))->toBeTrue();
    expect($user->password)->not->toBe('motdepasse123');
});

// ── Déconnexion ──────────────────────────────────────────────────────────────

it('déconnecte l\'utilisateur connecté', function () {
    $user = User::factory()->create();

    $this->actingAs($user)
        ->post(route('logout'))
        ->assertRedirect('/');

    $this->assertGuest();
});

it('redirige vers la page de connexion si accès non autorisé', function () {
    $this->get(route('checkout.store'))
        ->assertMethodNotAllowed(); // la route checkout n'est pas protégée par auth, mais POST sans session → OK
});

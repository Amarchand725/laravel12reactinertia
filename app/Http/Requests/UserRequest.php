<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UserRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $user = $this->route('user');

        return [
            'name'          => ['required', 'string', 'min:3'],
            'email'         => ['required', 'email', Rule::unique('users', 'email')->ignore($user)],
            'password' => $user ? 'nullable|string|min:6' : 'required|string|min:6',

            // Foreign keys
            'roles' => 'nullable|array',
            'roles.*' => 'string',
        ];
    }

    public function prepareForValidation()
    {
        // if ($this->has('status_id')) {
        //     $this->merge([
        //         'status_id' => Status::where('uuid', $this->input('status_id'))->value('id')
        //     ]);
        // }
    }
}

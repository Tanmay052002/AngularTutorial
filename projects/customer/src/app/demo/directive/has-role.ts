import { Directive, inject, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appHasRole]',
})
export class HasRole {
  constructor() { }

  templateRef = inject(TemplateRef);
  vcRef = inject(ViewContainerRef);
  requiredRole = 'ADMIN';
  currentRole!: string;
  elseTemplateRef!: TemplateRef<unknown> | null;

  @Input() set appHasRoleElse(elseTemplateRef: TemplateRef<unknown> | null) {
    this.elseTemplateRef = elseTemplateRef;
    this.updateView();
  }

  @Input() set appHasRole(role: string) {
    this.currentRole = role;
    console.log(role);
    this.updateView();
  }
  updateView() {
    const isAuthorized = this.requiredRole === this.currentRole;
    if (isAuthorized) {
      this.vcRef.clear();
      this.vcRef.createEmbeddedView(this.templateRef);
    } else {
      this.vcRef.clear();
      if (this.elseTemplateRef) this.vcRef.createEmbeddedView(this.elseTemplateRef)

    }
  }

}
